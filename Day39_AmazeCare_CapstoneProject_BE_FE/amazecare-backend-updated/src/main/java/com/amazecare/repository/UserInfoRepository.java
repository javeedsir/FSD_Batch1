package com.amazecare.repository;

import com.amazecare.entity.UserInfo;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserInfoRepository extends JpaRepository<UserInfo, Integer> {
    Optional<UserInfo> findByName(String name);
    List<UserInfo> findByEmail(String email);
    Optional<UserInfo> findByResetToken(String resetToken);
}
