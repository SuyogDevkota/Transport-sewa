import { Component } from 'react'
import { AlertTriangle } from 'lucide-react'
import './ErrorBoundary.css'

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('T-Sewa ErrorBoundary:', error, info)
  }

  handleReload = () => {
    window.location.reload()
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <div className="error-boundary__card card">
            <AlertTriangle className="error-boundary__icon" aria-hidden />
            <h1 className="error-boundary__title">Something went wrong</h1>
            <p className="error-boundary__text">
              An unexpected error occurred. Please reload the page. If the problem persists, clear
              site data for this demo app.
            </p>
            {this.state.error?.message && (
              <pre className="error-boundary__pre">{this.state.error.message}</pre>
            )}
            <button type="button" className="btn btn--primary" onClick={this.handleReload}>
              Reload page
            </button>
          </div>
        </div>
      )
    }
    return this.props.children
  }
}
