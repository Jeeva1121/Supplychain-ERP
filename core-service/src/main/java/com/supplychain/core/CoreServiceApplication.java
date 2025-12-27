package com.supplychain.core;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import com.supplychain.core.domain.*;
import com.supplychain.core.repository.*;
import java.math.BigDecimal;

@SpringBootApplication
public class CoreServiceApplication {
    public static void main(String[] args) {
        SpringApplication.run(CoreServiceApplication.class, args);
    }

    @Bean
    public CommandLineRunner dataLoader(ProductRepository productRepo, WarehouseRepository warehouseRepo,
            InventoryRepository inventoryRepo) {
        return args -> {
            Warehouse w1 = new Warehouse();
            w1.setLocation("New York");
            w1.setCapacity(1000);
            w1 = warehouseRepo.save(w1);

            Product p1 = new Product();
            p1.setSku("LAPTOP-001");
            p1.setName("High-End Laptop");
            p1.setPrice(new BigDecimal("1200.00"));
            p1.setCost(new BigDecimal("800.00"));
            p1.setCategory("Electronics");
            p1.setMinStockLevel(10);
            p1 = productRepo.save(p1);

            Inventory i1 = new Inventory();
            i1.setProduct(p1);
            i1.setWarehouse(w1);
            i1.setCurrentStock(50);
            i1.setReservedStock(0);
            inventoryRepo.save(i1);

            System.out.println(">>> Bootstrap Data Loaded: Product ID=" + p1.getId() + ", Warehouse ID=" + w1.getId());
        };
    }
}
