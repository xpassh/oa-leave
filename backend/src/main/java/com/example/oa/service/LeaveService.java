package com.example.oa.service;

import com.example.oa.model.LeaveRequest;
import com.example.oa.model.User;
import com.example.oa.repository.LeaveRequestRepository;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
public class LeaveService {

    private final LeaveRequestRepository leaveRequestRepository;

    public LeaveService(LeaveRequestRepository leaveRequestRepository) {
        this.leaveRequestRepository = leaveRequestRepository;
    }

    public List<LeaveRequest> listAll() {
        return leaveRequestRepository.findAll();
    }

    public LeaveRequest create(LeaveRequest req, User requester) {
        req.setRequester(requester);
        req.setStatus("PENDING");
        req.setCreatedAt(Instant.now());
        return leaveRequestRepository.save(req);
    }

    public LeaveRequest getById(Long id) {
        return leaveRequestRepository.findById(id).orElse(null);
    }
}
