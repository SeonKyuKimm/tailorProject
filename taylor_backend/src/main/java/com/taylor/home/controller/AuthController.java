package com.taylor.home.controller;


import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.taylor.home.dto.LoginDto;
import com.taylor.home.service.UserService;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/auth")
public class AuthController {
	
	private final UserService userService;
	
	@PostMapping("/login")
	public ResponseEntity<?> login(@RequestBody LoginDto dto) {
		
		LoginDto res = userService.login(dto);
		
		if(res == null) {
			return ResponseEntity.status(401).body("실패하였슴");
		}
		
		return ResponseEntity.ok(res);
	}
}
