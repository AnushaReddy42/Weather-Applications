package com.example.weather.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.weather.Repository.UserRepository;
import com.example.weather.model.Users;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
public class UserController {
    @Autowired
    UserRepository ur;
    @PostMapping("/register")
    String Register(@RequestBody Users u){
      Users result= ur.findByUsername(u.getusername());
      if(result!=null){
        return"user exists";
      }
      this.ur.save(u);
      return "resistration successfully done";
    }
      @PostMapping("/login")
    String Login(@RequestBody Users u){
      Users result= ur.findByUsername(u.getusername());
      if(result!=null && result.getpassword().equals(u.getpassword())){
        return"Login succesful";
      }
      this.ur.save(u);
      return "Invalid username or password";
    }
}
