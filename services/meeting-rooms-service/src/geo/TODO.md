Add new endpoint for getting available cities / neighborhoods by search criteria 

Example: /api/v1/locations?search=Cop

Response:
```json
{
  "cities": [
    {
      "name": "Copenhagen",
      "country": "Denmark"
    },
    {
      "name": "Medellin",
      "country": "Colombia",
      "neighborhoods": [
        {
          "name": "Cop___"
        },
        {
          "name": "___cop____"
        }
      ]
    }
  ]
}
```

Notes: 

1. The search criteria should be case-insensitive
2. The search criteria should be a substring of the city name or neighborhood name
3. The search criteria should be at least 2 characters long
4. The search criteria should be trimmed
5. Always return the cities first, then the neighborhoods, if possible 
6. If there is a neighborhood that matches the search criteria, return the city name as well (even if it doesn't match the search criteria)
7. Always return the country name as well
