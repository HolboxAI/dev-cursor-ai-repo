package com.teapost.config;

import com.teapost.category.Category;
import com.teapost.category.CategoryRepository;
import com.teapost.product.Product;
import com.teapost.product.ProductRepository;
import com.teapost.user.Role;
import com.teapost.user.User;
import com.teapost.user.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.util.List;

@Configuration
public class DataSeeder {

    @Bean
    CommandLineRunner seed(CategoryRepository categoryRepository,
                           ProductRepository productRepository,
                           UserRepository userRepository,
                           PasswordEncoder passwordEncoder) {
        return args -> {
            if (categoryRepository.count() > 0) {
                return; // already seeded
            }

            // --- Demo users ---
            User admin = new User();
            admin.setName("TeaPost Admin");
            admin.setEmail("admin@teapost.com");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole(Role.ADMIN);
            userRepository.save(admin);

            User demo = new User();
            demo.setName("Demo Customer");
            demo.setEmail("demo@teapost.com");
            demo.setPassword(passwordEncoder.encode("demo123"));
            demo.setRole(Role.USER);
            userRepository.save(demo);

            // --- Categories ---
            Category green = category("Green Tea", "Fresh, grassy, and full of antioxidants.",
                    "https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?w=800&q=80");
            Category black = category("Black Tea", "Bold, malty classics for every morning.",
                    "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=800&q=80");
            Category herbal = category("Herbal", "Caffeine-free blends to help you unwind.",
                    "https://images.unsplash.com/photo-1563911892437-1feda0179e1b?w=800&q=80");
            Category oolong = category("Oolong", "Complex, semi-oxidized teas with layered aromas.",
                    "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80");
            categoryRepository.saveAll(List.of(green, black, herbal, oolong));

            // --- Products ---
            productRepository.saveAll(List.of(
                product("Sencha Supreme", "Japanese steamed green tea with a smooth, umami finish.",
                        "12.50", 120, "Japan", green,
                        "https://images.unsplash.com/photo-1556881286-fc6915169721?w=800&q=80"),
                product("Dragonwell Longjing", "Pan-roasted green tea, sweet and nutty.",
                        "18.00", 80, "China", green,
                        "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800&q=80"),
                product("Assam Gold", "Robust malty black tea, perfect with milk.",
                        "9.75", 200, "India", black,
                        "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800&q=80"),
                product("Earl Grey Royale", "Black tea scented with bergamot oil.",
                        "11.25", 150, "Sri Lanka", black,
                        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80"),
                product("Chamomile Calm", "Soothing caffeine-free floral infusion.",
                        "8.50", 175, "Egypt", herbal,
                        "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&q=80"),
                product("Peppermint Fresh", "Cooling pure peppermint leaves.",
                        "7.90", 160, "Morocco", herbal,
                        "https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?w=800&q=80"),
                product("Iron Goddess Oolong", "Tie Guan Yin with orchid aroma.",
                        "22.00", 60, "China", oolong,
                        "https://images.unsplash.com/photo-1571066811602-716837d681de?w=800&q=80"),
                product("Milk Oolong", "Creamy, buttery oolong with a silky body.",
                        "24.50", 45, "Taiwan", oolong,
                        "https://images.unsplash.com/photo-1594631252845-29fc4cc8cde9?w=800&q=80")
            ));
        };
    }

    private Category category(String name, String description, String imageUrl) {
        Category c = new Category();
        c.setName(name);
        c.setDescription(description);
        c.setImageUrl(imageUrl);
        return c;
    }

    private Product product(String name, String description, String price, int stock,
                            String origin, Category category, String imageUrl) {
        Product p = new Product();
        p.setName(name);
        p.setDescription(description);
        p.setPrice(new BigDecimal(price));
        p.setStock(stock);
        p.setOrigin(origin);
        p.setCategory(category);
        p.setImageUrl(imageUrl);
        return p;
    }
}
