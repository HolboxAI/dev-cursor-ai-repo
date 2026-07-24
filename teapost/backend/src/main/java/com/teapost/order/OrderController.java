package com.teapost.order;

import com.teapost.order.dto.CheckoutRequest;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping("/checkout")
    public Order checkout(Authentication auth, @RequestBody(required = false) CheckoutRequest request) {
        String address = request != null ? request.getShippingAddress() : null;
        return orderService.checkout(auth.getName(), address);
    }

    @GetMapping
    public List<Order> myOrders(Authentication auth) {
        return orderService.myOrders(auth.getName());
    }

    @GetMapping("/{id}")
    public Order getOrder(Authentication auth, @PathVariable Long id) {
        return orderService.getOrder(auth.getName(), id);
    }
}
