import { useEffect, useState } from 'react';
import { Alert, Box, Button, Typography } from '@mui/material';
import {
  BASE_PRESETS,
  BasePosition,
  BasePreset,
  useBaseStatus,
  useSetBasePosition,
  useSetBasePreset,
  useStopBase,
} from '@api/baseControl.ts';
import PageContainer from '../PageContainer.tsx';
import PageHeader from '@components/PageHeader.tsx';
import BedVisualization from './BedVisualization.tsx';
import AngleControl from './AngleControl.tsx';

const HEAD_LIMIT = 60;
const FEET_LIMIT = 45;
const FEED_RATE = 50;
// Keep "moving" showing briefly after a command, so the base has time to start reporting motion.
// The bed animation uses the same window, so the bed and the Stop/Submit button finish together.
const MIN_OPTIMISTIC_MS = 2000;
// After movement completes, the bed holds its final image this long before switching to the server's state.
const BED_SETTLE_MS = 1000;

const PRESET_NAMES = Object.keys(BASE_PRESETS) as BasePreset[];

type BedAngles = { head: number; feet: number };
type BedAnimation = { from: BedAngles; to: BedAngles; startedAt: number };

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

// Angles at a given animation progress (0..1), rounded so the bed image index changes in whole degrees.
const bedAnglesAt = ({ from, to }: BedAnimation, progress: number): BedAngles => {
  const lerp = (start: number, end: number) => Math.round(start + (end - start) * progress);
  return { head: lerp(from.head, to.head), feet: lerp(from.feet, to.feet) };
};

export default function BaseControlPage() {
  // Unsubmitted angle edits. null means the display follows the backend position.
  const [draft, setDraft] = useState<BasePosition | null>(null);
  const [isOptimisticallyMoving, setIsOptimisticallyMoving] = useState(false);
  const [optimisticStartedAt, setOptimisticStartedAt] = useState<number | null>(null);
  const [movingToPreset, setMovingToPreset] = useState<BasePreset | null>(null);
  const [commandError, setCommandError] = useState<string | null>(null);
  // Bed image animation. null means the bed follows the server.
  const [bedAnimation, setBedAnimation] = useState<BedAnimation | null>(null);
  const [bedNow, setBedNow] = useState(() => Date.now());

  const { data: baseStatus } = useBaseStatus();
  const setPositionMutation = useSetBasePosition();
  const setPresetMutation = useSetBasePreset();
  const stopMutation = useStopBase();

  const startOptimistic = () => {
    setIsOptimisticallyMoving(true);
    setOptimisticStartedAt(Date.now());
  };

  const stopOptimistic = () => {
    setIsOptimisticallyMoving(false);
    setOptimisticStartedAt(null);
    setMovingToPreset(null);
  };

  // Clear the optimistic "moving" flag once the motors have stopped and the minimum window has passed.
  // A timer (not just the dependency change) handles the case where the server never reports motion.
  useEffect(() => {
    if (!isOptimisticallyMoving || baseStatus?.isMoving) return;
    const elapsed = Date.now() - (optimisticStartedAt ?? 0);
    const timer = setTimeout(stopOptimistic, Math.max(0, MIN_OPTIMISTIC_MS - elapsed));
    return () => clearTimeout(timer);
  }, [isOptimisticallyMoving, baseStatus?.isMoving, optimisticStartedAt]);

  // Redraw the bed on each frame while it animates.
  useEffect(() => {
    if (!bedAnimation) return;
    let frame = 0;
    const tick = () => {
      const now = Date.now();
      setBedNow(now);
      if (now - bedAnimation.startedAt < MIN_OPTIMISTIC_MS) frame = requestAnimationFrame(tick);
    };
    tick();
    return () => cancelAnimationFrame(frame);
  }, [bedAnimation]);

  const isMovingNow = isOptimisticallyMoving || Boolean(baseStatus?.isMoving);
  const bedProgress = bedAnimation
    ? Math.min(1, Math.max(0, (bedNow - bedAnimation.startedAt) / MIN_OPTIMISTIC_MS))
    : 1;
  const bedReached = bedProgress >= 1;

  // Once the bed has reached its target and the base has stopped, hold briefly, then hand the bed back to the server.
  useEffect(() => {
    if (!bedAnimation || !bedReached || isMovingNow) return;
    const timer = setTimeout(() => setBedAnimation(null), BED_SETTLE_MS);
    return () => clearTimeout(timer);
  }, [bedAnimation, bedReached, isMovingNow]);

  if (!baseStatus) {
    return <PageContainer><PageHeader title="Elevation"/></PageContainer>;
  }

  if (baseStatus.isConfigured === false) {
    return (
      <PageContainer>
        <PageHeader title="Elevation"/>
        <Alert severity="info">
          Elevation is unavailable on this device. It is hidden from navigation because no elevation-capable base was detected.
        </Alert>
      </PageContainer>
    );
  }

  // The backend is the source of truth; the draft only exists while the user has unsubmitted edits.
  const backendPosition: BasePosition = { head: baseStatus.head, feet: baseStatus.feet, feedRate: FEED_RATE };
  const position = draft ?? backendPosition;
  const hasPendingChanges = draft !== null && (draft.head !== backendPosition.head || draft.feet !== backendPosition.feet);
  const bedDisplay: BedAngles = bedAnimation
    ? bedAnglesAt(bedAnimation, bedProgress)
    : { head: backendPosition.head, feet: backendPosition.feet };

  const isActuallyMoving = isOptimisticallyMoving || baseStatus.isMoving;
  const isMutating = setPositionMutation.isPending || setPresetMutation.isPending || stopMutation.isPending;
  const activePreset = PRESET_NAMES.find(
    (name) => BASE_PRESETS[name].head === position.head && BASE_PRESETS[name].feet === position.feet,
  );

  const cancelBedAnimation = () => setBedAnimation(null);

  // Starts the bed animation from wherever the bed currently is toward the target.
  const animateBedTo = (target: BedAngles) => {
    setBedAnimation({ from: bedDisplay, to: target, startedAt: Date.now() });
  };

  // Runs a backend command, surfacing any failure in the page instead of an unhandled rejection.
  const runCommand = async (command: () => Promise<unknown>) => {
    setCommandError(null);
    try {
      await command();
    } catch {
      stopOptimistic();
      cancelBedAnimation();
      setCommandError('The base did not accept the command. Check the connection and try again.');
    }
  };

  // +/- only edits the draft; nothing is sent until the user presses Submit.
  const updateAngle = (key: 'head' | 'feet', value: number) => {
    setDraft({ ...position, [key]: value });
  };

  const handleSubmit = () => {
    if (!draft) return;
    const submitted = draft;
    animateBedTo({ head: submitted.head, feet: submitted.feet });
    startOptimistic();
    void runCommand(async () => {
      await setPositionMutation.mutateAsync({ ...submitted, feedRate: FEED_RATE });
      // Clear the draft only if the user has not edited it again while the request was in flight.
      setDraft((current) => (current === submitted ? null : current));
    });
  };

  const handleStop = () => {
    // Freeze the bed where it is; it returns to the server state once the base has settled.
    setBedAnimation({ from: bedDisplay, to: bedDisplay, startedAt: Date.now() - MIN_OPTIMISTIC_MS });
    stopOptimistic();
    void runCommand(() => stopMutation.mutateAsync());
  };

  const handlePresetClick = (preset: BasePreset) => {
    // Tapping the preset that is currently moving acts as a stop button.
    if (movingToPreset === preset && isActuallyMoving) {
      handleStop();
      return;
    }
    // A preset overrides any unsubmitted angle edits.
    setDraft(null);
    const { head, feet } = BASE_PRESETS[preset];
    animateBedTo({ head, feet });
    startOptimistic();
    setMovingToPreset(preset);
    void runCommand(() => setPresetMutation.mutateAsync(preset));
  };

  return (
    <PageContainer sx={ { maxWidth: 560 } }>
      <PageHeader title="Elevation"/>

      <BedVisualization headPosition={ bedDisplay.head } feetPosition={ bedDisplay.feet }/>

      <Box sx={ { display: 'flex', justifyContent: 'center', gap: { xs: 3, sm: 5 } } }>
        <AngleControl
          label="Head"
          value={ position.head }
          max={ HEAD_LIMIT }
          onChange={ (head) => updateAngle('head', head) }
        />
        <AngleControl
          label="Feet"
          value={ position.feet }
          max={ FEET_LIMIT }
          onChange={ (feet) => updateAngle('feet', feet) }
        />
      </Box>

      { isActuallyMoving ? (
        <Button
          variant="contained"
          color="error"
          fullWidth
          onClick={ handleStop }
          disabled={ stopMutation.isPending }
        >
          { stopMutation.isPending ? 'Stopping…' : 'Stop movement' }
        </Button>
      ) : (
        <Button
          variant="contained"
          fullWidth
          onClick={ handleSubmit }
          disabled={ !hasPendingChanges || isMutating }
          // The theme's primary override would otherwise keep the dark fill when disabled.
          sx={ { '&.Mui-disabled': { bgcolor: 'action.disabledBackground', color: 'text.disabled' } } }
        >
          { setPositionMutation.isPending ? 'Submitting…' : 'Submit' }
        </Button>
      ) }

      { commandError && <Alert severity="error">{ commandError }</Alert> }

      <Box sx={ { display: 'flex', flexDirection: 'column', gap: 1.5 } }>
        { PRESET_NAMES.map((preset) => {
          const isStopButton = movingToPreset === preset && isActuallyMoving;
          const isActive = activePreset === preset;
          const isDisabled = !isStopButton && (isActuallyMoving || isMutating);
          const { head, feet } = BASE_PRESETS[preset];

          return (
            <Button
              key={ preset }
              variant="outlined"
              fullWidth
              onClick={ () => handlePresetClick(preset) }
              disabled={ isDisabled }
              aria-pressed={ isActive }
              sx={ {
                justifyContent: 'space-between', py: 1.5, px: 2.5,
                color: isStopButton ? 'error.main' : isActive ? 'text.primary' : 'text.secondary',
                bgcolor: isActive ? 'action.selected' : 'transparent',
                borderColor: isStopButton ? 'error.main' : 'divider',
              } }
            >
              <Box sx={ { display: 'flex', alignItems: 'center', gap: 1.5 } }>
                <img
                  src={ `/icons/preset-${preset}-active.svg` }
                  alt=""
                  width={ 24 }
                  height={ 24 }
                  style={ { opacity: isActive || isStopButton ? 1 : 0.5 } }
                />
                <span>{ isStopButton ? 'Stop' : capitalize(preset) }</span>
              </Box>
              <Typography variant="body2" sx={ { color: 'inherit', fontVariantNumeric: 'tabular-nums' } }>
                { isStopButton ? 'Moving…' : `${head}° • ${feet}°` }
              </Typography>
            </Button>
          );
        }) }
      </Box>

    </PageContainer>
  );
}
