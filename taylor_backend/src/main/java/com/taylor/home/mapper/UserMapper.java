package com.taylor.home.mapper;

import org.apache.ibatis.annotations.Mapper;

import com.taylor.home.dto.LoginDto;

@Mapper
public interface UserMapper {
	LoginDto login(LoginDto dto);
}
