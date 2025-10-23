import React, { useState } from 'react';

interface ImageGenerationRequest {
  type: string;
  prompt: string;
  options?: any;
}

const ImageGenerator: React.FC = () => {
  const [request, setRequest] = useState<ImageGenerationRequest>({
    type: 'marketing',
    prompt: '',
    options: {}
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!request.prompt.trim()) {
      setError('Please enter a prompt');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('http://localhost:5000/api/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      const data = await response.json();

      if (data.success) {
        setResult(data);
      } else {
        setError(data.error || 'Failed to generate image');
      }
    } catch (err) {
      setError('Network error: ' + (err instanceof Error ? err.message : 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const handleGetStatus = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/mcp-status');
      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError('Failed to get MCP status: ' + (err instanceof Error ? err.message : 'Unknown error'));
    }
  };

  return (
    <div style={{ 
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      borderRadius: '16px',
      padding: '2rem',
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
      border: '1px solid rgba(255, 255, 255, 0.2)'
    }}>
      <h2 style={{
        margin: '0 0 1.5rem 0',
        fontSize: '1.5rem',
        fontWeight: '600',
        color: '#2c3e50',
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        🎨 MCP Image Generator
      </h2>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '1.5rem',
        marginBottom: '2rem'
      }}>
        <div>
          <label style={{ 
            display: 'block', 
            marginBottom: '0.75rem', 
            fontWeight: '600',
            color: '#495057',
            fontSize: '0.95rem'
          }}>
            Generation Type:
          </label>
          <select 
            value={request.type} 
            onChange={(e) => setRequest({...request, type: e.target.value})}
            style={{ 
              width: '100%',
              padding: '0.75rem 1rem', 
              borderRadius: '8px', 
              border: '2px solid #e9ecef',
              fontSize: '0.95rem',
              backgroundColor: 'white',
              transition: 'all 0.2s ease',
              outline: 'none'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#007bff';
              e.target.style.boxShadow = '0 0 0 3px rgba(0, 123, 255, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e9ecef';
              e.target.style.boxShadow = 'none';
            }}
          >
            <option value="marketing">Marketing Image</option>
            <option value="logo">Business Logo</option>
            <option value="product">Product Mockup</option>
            <option value="food">Food Photography</option>
            <option value="portrait">Business Portrait</option>
            <option value="commercial">Commercial Product</option>
          </select>
        </div>

        <div>
          <label style={{ 
            display: 'block', 
            marginBottom: '0.75rem', 
            fontWeight: '600',
            color: '#495057',
            fontSize: '0.95rem'
          }}>
            Prompt:
          </label>
          <textarea
            value={request.prompt}
            onChange={(e) => setRequest({...request, prompt: e.target.value})}
            placeholder="Describe the image you want to generate..."
            style={{ 
              width: '100%', 
              height: '120px', 
              padding: '0.75rem 1rem', 
              borderRadius: '8px', 
              border: '2px solid #e9ecef',
              fontSize: '0.95rem',
              backgroundColor: 'white',
              resize: 'vertical',
              transition: 'all 0.2s ease',
              outline: 'none',
              fontFamily: 'inherit'
            }}
            onFocus={(e) => {
              e.target.style.borderColor = '#007bff';
              e.target.style.boxShadow = '0 0 0 3px rgba(0, 123, 255, 0.1)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = '#e9ecef';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>
      </div>

      <div style={{ 
        display: 'flex', 
        gap: '1rem', 
        flexWrap: 'wrap',
        marginBottom: '2rem'
      }}>
        <button 
          onClick={handleGenerate}
          disabled={loading}
          style={{
            background: loading 
              ? 'linear-gradient(135deg, #6c757d, #5a6268)' 
              : 'linear-gradient(135deg, #007bff, #0056b3)',
            color: 'white',
            padding: '0.75rem 1.5rem',
            border: 'none',
            borderRadius: '8px',
            cursor: loading ? 'not-allowed' : 'pointer',
            fontSize: '0.95rem',
            fontWeight: '600',
            transition: 'all 0.2s ease',
            boxShadow: loading ? 'none' : '0 4px 12px rgba(0, 123, 255, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
          onMouseEnter={(e) => {
            if (!loading) {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 6px 16px rgba(0, 123, 255, 0.4)';
            }
          }}
          onMouseLeave={(e) => {
            if (!loading) {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 123, 255, 0.3)';
            }
          }}
        >
          {loading ? (
            <>
              <div style={{
                width: '16px',
                height: '16px',
                border: '2px solid rgba(255, 255, 255, 0.3)',
                borderTop: '2px solid white',
                borderRadius: '50%',
                animation: 'spin 1s linear infinite'
              }}></div>
              Generating...
            </>
          ) : (
            <>
              ✨ Generate Image
            </>
          )}
        </button>

        <button 
          onClick={handleGetStatus}
          style={{
            background: 'linear-gradient(135deg, #28a745, #20c997)',
            color: 'white',
            padding: '0.75rem 1.5rem',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '0.95rem',
            fontWeight: '600',
            transition: 'all 0.2s ease',
            boxShadow: '0 4px 12px rgba(40, 167, 69, 0.3)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(40, 167, 69, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(40, 167, 69, 0.3)';
          }}
        >
          📊 Get MCP Status
        </button>
      </div>

      {error && (
        <div style={{ 
          background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
          color: 'white',
          padding: '1rem 1.5rem', 
          borderRadius: '12px',
          marginBottom: '1.5rem',
          fontSize: '0.95rem',
          fontWeight: '500',
          display: 'flex',
          alignItems: 'center',
          gap: '0.75rem',
          boxShadow: '0 4px 12px rgba(255, 107, 107, 0.3)'
        }}>
          <span style={{ fontSize: '1.2rem' }}>❌</span>
          {error}
        </div>
      )}

      {result && (
        <div style={{ 
          background: 'linear-gradient(135deg, #d4edda, #c3e6cb)',
          border: '1px solid #c3e6cb',
          borderRadius: '16px',
          padding: '1.5rem',
          marginTop: '1.5rem',
          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1)'
        }}>
          <h3 style={{
            margin: '0 0 1.5rem 0',
            color: '#155724',
            fontSize: '1.25rem',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            ✅ Result
          </h3>
          
          {/* Display generated image if available */}
          {result.filepath && (
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{
                margin: '0 0 1rem 0',
                color: '#155724',
                fontSize: '1.1rem',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                🖼️ Generated Image
              </h4>
              <div style={{ 
                background: 'white',
                borderRadius: '12px', 
                padding: '1rem', 
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                border: '2px solid #28a745',
                display: 'inline-block',
                maxWidth: '100%'
              }}>
                <img 
                  src={`http://localhost:5000/generated-images/${result.filename || result.filepath.split('/').pop()}`}
                  alt="Generated image"
                  style={{ 
                    maxWidth: '100%', 
                    maxHeight: '400px', 
                    borderRadius: '8px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                    display: 'block'
                  }}
                  onError={(e) => {
                    console.error('Image failed to load:', e);
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
              <div style={{ 
                marginTop: '1rem', 
                padding: '0.75rem 1rem',
                background: 'rgba(255, 255, 255, 0.8)',
                borderRadius: '8px',
                fontSize: '0.9rem', 
                color: '#495057',
                fontWeight: '500'
              }}>
                <strong>📁 File:</strong> {result.filename || result.filepath.split('/').pop()}
              </div>
            </div>
          )}
          
          <div style={{
            background: 'rgba(255, 255, 255, 0.8)',
            borderRadius: '12px',
            padding: '1rem',
            border: '1px solid rgba(0, 0, 0, 0.1)'
          }}>
            <h4 style={{
              margin: '0 0 0.75rem 0',
              color: '#495057',
              fontSize: '1rem',
              fontWeight: '600'
            }}>
              📋 Response Data
            </h4>
            <pre style={{ 
              background: 'transparent', 
              padding: 0,
              margin: 0,
              overflow: 'auto',
              maxHeight: '300px',
              fontSize: '0.875rem',
              lineHeight: '1.5',
              color: '#495057'
            }}>
              {JSON.stringify(result, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageGenerator;
