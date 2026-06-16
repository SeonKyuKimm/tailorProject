package com.taylor.home.controller;

import java.util.Map;

import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
	
	@PostMapping("/login")
	public String login(@RequestBody Map<String, String> req) {
		
		String usrId = req.get("usrId");
		String usrPw = req.get("usrPw");
		
		return "OK";
	}
}
