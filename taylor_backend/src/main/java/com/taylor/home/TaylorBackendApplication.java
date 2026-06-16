package com.taylor.home;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@MapperScan("com.taylor.home.mapper")
public class TaylorBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(TaylorBackendApplication.class, args);
	}

}
