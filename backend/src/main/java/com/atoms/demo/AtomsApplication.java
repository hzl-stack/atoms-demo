package com.atoms.demo;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

@SpringBootApplication
@EnableDiscoveryClient
public class AtomsApplication {

    public static void main(String[] args) {
        SpringApplication.run(AtomsApplication.class, args);
    }
}