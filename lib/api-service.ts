/**
 * Generic REST API Service
 * This service provides a unified interface to call any REST API
 */

interface ApiRequestOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  body?: Record<string, any>;
  headers?: Record<string, string>;
  query?: Record<string, string | number | boolean>;
}

interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  status: number;
}

class RestApiService {
  private baseUrl: string;
  private apiKey: string;

  constructor() {
    this.baseUrl = process.env.API_REST_URL || '';
    this.apiKey = process.env.API_KEY || '';

    if (!this.baseUrl) {
      console.warn('API_REST_URL environment variable not set');
    }
    if (!this.apiKey) {
      console.warn('API_KEY environment variable not set');
    }
  }

  /**
   * Make a generic API request
   */
  async request<T = any>(
    endpoint: string,
    options: ApiRequestOptions = {}
  ): Promise<ApiResponse<T>> {
    try {
      const {
        method = 'GET',
        body,
        headers = {},
        query = {},
      } = options;

      // Build URL with query parameters
      let url = `${this.baseUrl}${endpoint}`;
      const queryParams = new URLSearchParams();
      
      Object.entries(query).forEach(([key, value]) => {
        queryParams.append(key, String(value));
      });

      if (queryParams.toString()) {
        url += `?${queryParams.toString()}`;
      }

      // Prepare headers
      const finalHeaders: Record<string, string> = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
        ...headers,
      };

      // Make the request
      const response = await fetch(url, {
        method,
        headers: finalHeaders,
        body: body ? JSON.stringify(body) : undefined,
      });

      const data = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: data?.error || `API Error: ${response.statusText}`,
          status: response.status,
        };
      }

      return {
        success: true,
        data: data as T,
        status: response.status,
      };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      console.error('API Service Error:', errorMessage);
      
      return {
        success: false,
        error: errorMessage,
        status: 500,
      };
    }
  }

  /**
   * GET request
   */
  async get<T = any>(
    endpoint: string,
    query?: Record<string, string | number | boolean>
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET', query });
  }

  /**
   * POST request
   */
  async post<T = any>(
    endpoint: string,
    body: Record<string, any>
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'POST', body });
  }

  /**
   * PUT request
   */
  async put<T = any>(
    endpoint: string,
    body: Record<string, any>
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'PUT', body });
  }

  /**
   * DELETE request
   */
  async delete<T = any>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  /**
   * PATCH request
   */
  async patch<T = any>(
    endpoint: string,
    body: Record<string, any>
  ): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'PATCH', body });
  }
}

// Export singleton instance
export const apiService = new RestApiService();

// Export class for testing or multiple instances
export default RestApiService;
