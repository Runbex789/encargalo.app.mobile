import axios from 'axios';

interface GeocodingResult {
  formattedAddress: string;
  shortAddress: string;
}

interface GeocodingAddressComponent {
  long_name: string;
  short_name: string;
  types: string[];
}

interface GeocodingResponse {
  results: Array<{
    formatted_address: string;
    address_components: GeocodingAddressComponent[];
  }>;
  status: string;
}

export async function reverseGeocode(lat: number, lng: number): Promise<GeocodingResult> {
  const apiKey = process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY;
  const response = await axios.get<GeocodingResponse>(
    `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${apiKey}`,
  );

  const results = response.data.results;
  if (!results || results.length === 0) {
    throw new Error('No geocoding results found');
  }

  const result = results[0];
  const formattedAddress = result.formatted_address;
  const shortAddress = result.address_components?.[0]?.long_name ?? formattedAddress;

  return { formattedAddress, shortAddress };
}
