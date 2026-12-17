import React, { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class WebGLErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback ?? (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-40 h-40 rounded-full border border-[#C9A24B]/30 bg-radial from-[#C9A24B]/15 to-transparent" />
          </div>
        )
      );
    }
    return this.props.children;
  }
}
