
package com.example.Weather.service;

import com.example.Weather.model.HistoricalWeatherResponse;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
public class WeatherService {

    private final String API_KEY = "YOUR_API_KEY";
    private final String BASE_URL = "http://api.weatherapi.com/v1/history.json";

    public List<HistoricalWeatherResponse> getLast7DaysWeather(String city) {
        List<HistoricalWeatherResponse> results = new ArrayList<>();
        RestTemplate restTemplate = new RestTemplate();
        ObjectMapper mapper = new ObjectMapper();

        for (int i = 1; i <= 7; i++) {
            LocalDate date = LocalDate.now().minusDays(i);
            String url = BASE_URL + "?key=" + API_KEY + "&q=" + city + "&dt=" + date;

            try {
                String response = restTemplate.getForObject(url, String.class);
                JsonNode root = mapper.readTree(response);
                JsonNode day = root.path("forecast").path("forecastday").get(0).path("day");

                HistoricalWeatherResponse data = new HistoricalWeatherResponse();
                data.setCity(city);
                data.setDate(date.toString());
                data.setTemperature(day.path("avgtemp_c").asDouble());
                data.setHumidity(day.path("avghumidity").asInt());
                data.setCondition(day.path("condition").path("text").asText());

                results.add(data);
            } catch (Exception e) {
                System.err.println("Error fetching data for date: " + date + " -> " + e.getMessage());
            }
        }

        return results;
    }
}
