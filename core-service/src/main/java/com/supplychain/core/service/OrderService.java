package com.supplychain.core.service;

import com.supplychain.core.domain.Inventory;
import com.supplychain.core.domain.Order;
import com.supplychain.core.domain.OrderItem;
import com.supplychain.core.repository.InventoryRepository;
import com.supplychain.core.repository.OrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final InventoryRepository inventoryRepository;

    public OrderService(OrderRepository orderRepository,
            InventoryRepository inventoryRepository) {
        this.orderRepository = orderRepository;
        this.inventoryRepository = inventoryRepository;
    }

    @Transactional
    public Order createOrder(Long customerId, List<OrderItemRequest> itemRequests, Long warehouseId) {
        Order order = Order.builder()
                .customerId(customerId)
                .status(Order.OrderStatus.PENDING)
                .items(new ArrayList<>())
                .build();

        for (OrderItemRequest req : itemRequests) {
            Inventory inventory = inventoryRepository
                    .findByProductIdAndWarehouseIdWithLock(req.getProductId(), warehouseId)
                    .orElseThrow(() -> new RuntimeException("Product not found in warehouse"));

            if (inventory.getCurrentStock() < req.getQuantity()) {
                throw new RuntimeException("Insufficient stock for product " + req.getProductId());
            }

            inventory.setCurrentStock(inventory.getCurrentStock() - req.getQuantity());
            inventoryRepository.save(inventory);

            OrderItem item = OrderItem.builder()
                    .order(order)
                    .product(inventory.getProduct())
                    .quantity(req.getQuantity())
                    .priceAtPurchase(inventory.getProduct().getPrice())
                    .build();
            order.getItems().add(item);
        }

        order.setTotalAmount(order.getItems().stream()
                .map(i -> i.getPriceAtPurchase().multiply(java.math.BigDecimal.valueOf(i.getQuantity())))
                .reduce(java.math.BigDecimal.ZERO, java.math.BigDecimal::add));

        return orderRepository.save(order);
    }

    public static class OrderItemRequest {
        private Long productId;
        private Integer quantity;

        public Long getProductId() {
            return productId;
        }

        public void setProductId(Long productId) {
            this.productId = productId;
        }

        public Integer getQuantity() {
            return quantity;
        }

        public void setQuantity(Integer quantity) {
            this.quantity = quantity;
        }
    }
}
