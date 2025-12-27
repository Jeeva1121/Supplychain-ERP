package com.supplychain.core.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.List;

@Service
public class AIService {
    private final String AI_SERVICE_URL = "http://localhost:8000/predict";
    private final RestTemplate restTemplate = new RestTemplate();

    public AIService() {
    }

    public PredictionResponse getPrediction(Long productId, List<Double> pastSales) {
        PredictionRequest request = new PredictionRequest();
        request.setProduct_id(productId);
        request.setPast_sales(pastSales);

        return restTemplate.postForObject(AI_SERVICE_URL, request, PredictionResponse.class);
    }

    public static class PredictionRequest {
        private Long product_id;
        private List<Double> past_sales;

        public Long getProduct_id() {
            return product_id;
        }

        public void setProduct_id(Long product_id) {
            this.product_id = product_id;
        }

        public List<Double> getPast_sales() {
            return past_sales;
        }

        public void setPast_sales(List<Double> past_sales) {
            this.past_sales = past_sales;
        }
    }

    public static class PredictionResponse {
        private Long product_id;
        private Double predicted_demand;
        private Double confidence;

        public Long getProduct_id() {
            return product_id;
        }

        public void setProduct_id(Long product_id) {
            this.product_id = product_id;
        }

        public Double getPredicted_demand() {
            return predicted_demand;
        }

        public void setPredicted_demand(Double predicted_demand) {
            this.predicted_demand = predicted_demand;
        }

        public Double getConfidence() {
            return confidence;
        }

        public void setConfidence(Double confidence) {
            this.confidence = confidence;
        }
    }
}
