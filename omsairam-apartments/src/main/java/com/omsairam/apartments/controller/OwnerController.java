package com.omsairam.apartments.controller;

import com.omsairam.apartments.model.Owner;
import com.omsairam.apartments.repository.OwnerRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/owners")
public class OwnerController {

    private final OwnerRepository repository;

    public OwnerController(OwnerRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<Owner> getAllOwners() {
        return repository.findAll();
    }

    @PostMapping
    public Owner addOwner(@RequestBody Owner owner) {
        return repository.save(owner);
    }
}

