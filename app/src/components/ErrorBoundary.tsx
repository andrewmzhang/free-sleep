import { Component, ErrorInfo as ReactErrorInfo, PropsWithChildren } from 'react';
import { Alert } from '@mui/material';


type ErrorInfo = {
  error: Error;
  componentStack: string;
}

type ErrorMessageProps = {
  componentName: string;
  errorInfo?: ErrorInfo;
}


const ErrorMessage = ({ componentName }: Pick<ErrorMessageProps, 'componentName'>) => (
  <Alert severity='error'>
    { componentName } failed to load
  </Alert>
);

type ErrorBoundaryProps = PropsWithChildren<Pick<ErrorMessageProps, 'componentName'>>;
type ErrorBoundaryState = { errorInfo?: ErrorInfo };

// Catches render errors in its children and shows a fallback instead of unmounting the whole app
// eslint-disable-next-line react/no-multi-comp
export default class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {};

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { errorInfo: { error, componentStack: '' } };
  }

  componentDidCatch(error: Error, info: ReactErrorInfo) {
    this.setState({ errorInfo: { error, componentStack: info.componentStack ?? '' } });
  }

  render() {
    if (this.state.errorInfo) {
      return <ErrorMessage componentName={ this.props.componentName }/>;
    }
    return this.props.children;
  }
}
