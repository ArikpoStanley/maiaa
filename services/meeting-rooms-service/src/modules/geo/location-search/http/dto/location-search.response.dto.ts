export interface CityResponse {
  name: string;
  country: string;
  neighborhoods: { name: string }[];
}

export interface LocationSearchResponseDTO {
  cities: CityResponse[];
}
