package com.example.weather.Repository;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.weather.model.Users;

@Repository
public interface UserRepository extends JpaRepository<Users,Integer> {
    Users findByUsername(String name);

}
