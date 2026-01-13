package com.example.oa.controller;

import com.example.oa.model.LeaveRequest;
import com.example.oa.model.User;
import com.example.oa.service.LeaveService;
import com.example.oa.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/leaves")
public class LeaveController {

    private final LeaveService leaveService;
    private final UserService userService;

    public LeaveController(LeaveService leaveService, UserService userService) {
        this.leaveService = leaveService;
        this.userService = userService;
    }

    @GetMapping
    public List<LeaveRequest> list() {
        return leaveService.listAll();
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody LeaveRequest req, @AuthenticationPrincipal UserDetails userDetails) {
        User user = userService.findByUsername(userDetails.getUsername());
        LeaveRequest created = leaveService.create(req, user);
        return ResponseEntity.ok(created);
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> get(@PathVariable Long id) {
        LeaveRequest r = leaveService.getById(id);
        if (r == null) return ResponseEntity.notFound().build();
        return ResponseEntity.ok(r);
    }
}
