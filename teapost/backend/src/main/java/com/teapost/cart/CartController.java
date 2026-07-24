package com.teapost.cart;

import com.teapost.cart.dto.AddToCartRequest;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public Cart getCart(Authentication auth) {
        return cartService.getOrCreateCart(auth.getName());
    }

    @PostMapping("/items")
    public Cart addItem(Authentication auth, @Valid @RequestBody AddToCartRequest request) {
        return cartService.addItem(auth.getName(), request.getProductId(), request.getQuantity());
    }

    @PutMapping("/items/{itemId}")
    public Cart updateItem(Authentication auth,
                           @PathVariable Long itemId,
                           @RequestParam int quantity) {
        return cartService.updateItem(auth.getName(), itemId, quantity);
    }

    @DeleteMapping("/items/{itemId}")
    public Cart removeItem(Authentication auth, @PathVariable Long itemId) {
        return cartService.removeItem(auth.getName(), itemId);
    }

    @DeleteMapping
    public Cart clear(Authentication auth) {
        return cartService.clear(auth.getName());
    }
}
