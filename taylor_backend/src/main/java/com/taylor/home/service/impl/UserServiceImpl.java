package com.taylor.home.service.impl;

import org.springframework.stereotype.Service;

import com.taylor.home.dto.LoginDto;
import com.taylor.home.service.UserService;

import lombok.RequiredArgsConstructor;
import com.taylor.home.mapper.UserMapper;

@RequiredArgsConstructor
@Service
public class UserServiceImpl implements UserService {
	
	public final UserMapper userMapper;
	
	@Override
	public LoginDto login(LoginDto dto) {
		return userMapper.login(dto);
	}
}
