import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { hasError: boolean };

// Catches errors raised while drawing the screens, so the page is never left blank.
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
        <div
          role="alert"
          className="max-w-sm rounded-lg bg-white p-6 text-center shadow"
        >
          <h1 className="text-xl font-semibold text-slate-900">
            Algo ha salido mal
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            Ha ocurrido un error inesperado. Recarga la página para continuar.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-4 rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
          >
            Recargar la página
          </button>
        </div>
      </div>
    );
  }
}
