import React from 'react';
import { useNavigate } from 'react-router-dom';

const Error = ({ 
  message = "Something went wrong!", 
  code = "500",
  onRetry 
}) => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleGoHome = () => {
    navigate('/');
  };

  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  return (
    <div className="error-container">
      <div className="error-content">
        <div className="error-icon">
          <span className="error-code">{code}</span>
          <div className="error-symbol">⚠️</div>
        </div>
        
        <h2 className="error-title">Oops! Something went wrong</h2>
        
        <p className="error-message">{message}</p>
        
        <div className="error-suggestions">
          <p>You might want to:</p>
          <ul>
            <li>Check your internet connection</li>
            <li>Refresh the page</li>
            <li>Try again in a few moments</li>
          </ul>
        </div>

        <div className="error-actions">
          <button onClick={handleRetry} className="btn btn-primary">
            🔄 Try Again
          </button>
          <button onClick={handleGoBack} className="btn btn-secondary">
            ⬅️ Go Back
          </button>
          <button onClick={handleGoHome} className="btn btn-outline">
            🏠 Go Home
          </button>
        </div>
      </div>
    </div>
  );
};

// Specific error types
export const NetworkError = ({ onRetry }) => {
  return (
    <Error 
      code="NETWORK"
      message="Unable to connect to the server. Please check your internet connection."
      onRetry={onRetry}
    />
  );
};

export const NotFoundError = ({ resource = "Page" }) => {
  return (
    <Error 
      code="404"
      message={`${resource} not found. The content you're looking for doesn't exist or has been moved.`}
    />
  );
};

export const ApiError = ({ endpoint, onRetry }) => {
  return (
    <Error 
      code="API"
      message={`Failed to fetch data from ${endpoint}. Please try again later.`}
      onRetry={onRetry}
    />
  );
};

export const NoResultsError = ({ searchTerm, onClear }) => {
  return (
    <div className="no-results-container">
      <div className="no-results-icon">🔍</div>
      <h3>No Results Found</h3>
      <p>We couldn't find any meals matching "{searchTerm}"</p>
      <div className="no-results-suggestions">
        <p>Suggestions:</p>
        <ul>
          <li>Check for spelling errors</li>
          <li>Try more general keywords</li>
          <li>Try searching by ingredient</li>
        </ul>
      </div>
      {onClear && (
        <button onClick={onClear} className="btn btn-primary">
          Clear Search
        </button>
      )}
    </div>
  );
};

export default Error;