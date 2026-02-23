/**
 * Example API endpoint demonstrating how to use the REST API service
 */
import { NextResponse } from 'next/server';
import { apiService } from '@/lib/api-service';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { endpoint, method = 'POST', data } = body;

    // Validate endpoint
    if (!endpoint) {
      return NextResponse.json(
        { error: 'Endpoint parameter is required' },
        { status: 400 }
      );
    }

    // Example: Call an external REST API
    // const response = await apiService.post('/some-endpoint', {
    //   message: 'Hello from signeasy-connect',
    // });

    // For this example, we'll echo the request
    const response = await apiService.request(endpoint, {
      method: method as any,
      body: data,
    });

    if (!response.success) {
      return NextResponse.json(
        { error: response.error },
        { status: response.status }
      );
    }

    return NextResponse.json({
      message: 'Successfully called API',
      data: response.data,
    });
  } catch (error) {
    console.error('Error calling API:', error);
    return NextResponse.json(
      { error: 'Failed to call API' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const endpoint = searchParams.get('endpoint');

  if (!endpoint) {
    return NextResponse.json(
      { error: 'Endpoint query parameter is required' },
      { status: 400 }
    );
  }

  try {
    const response = await apiService.get(endpoint);

    if (!response.success) {
      return NextResponse.json(
        { error: response.error },
        { status: response.status }
      );
    }

    return NextResponse.json({
      message: 'Successfully called API',
      data: response.data,
    });
  } catch (error) {
    console.error('Error calling API:', error);
    return NextResponse.json(
      { error: 'Failed to call API' },
      { status: 500 }
    );
  }
}
