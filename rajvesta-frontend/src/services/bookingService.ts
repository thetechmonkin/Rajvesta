const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001';

export interface BookingEnquiryData {
  name: string;
  phone: string;
  email?: string;
  numberOfPersons: number;
  expectedTravelDate: Date;
  packageId: number | null;
}

export const submitBookingEnquiry = async (data: BookingEnquiryData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: data.name,
        phone: data.phone,
        email: data.email || null,
        numberOfPersons: data.numberOfPersons,
        expectedTravelDate: data.expectedTravelDate.toISOString(),
        packageId: data.packageId ? String(data.packageId) : null,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to submit enquiry');
    }

    const result = await response.json();
    return result.data;
  } catch (error) {
    throw error;
  }
};
