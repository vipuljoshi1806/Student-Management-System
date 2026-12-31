
package com.example.demo.controller;

import java.util.List;

import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Entity.StudentEntity;
import com.example.demo.Repository.StudentRepository;

@CrossOrigin(origins = "http://localhost:5173") // Allow requests from React frontend
@RestController
@RequestMapping("/api/students")
public class StudentController {

    private final StudentRepository studentRepository;

    // Constructor Injection
    public StudentController(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // 1. CREATE - Add Student
    @PostMapping
    public StudentEntity addStudent(
            @RequestBody StudentEntity student) {

        return studentRepository.save(student);
    }

    // 2. READ - Get All Students
    @GetMapping
    public List<StudentEntity> getAllStudents() {

        return studentRepository.findAll();
    }

    // 3. READ - Get Student By ID
    @GetMapping("/{id}")
    public StudentEntity getStudentById(
            @PathVariable Long id) {

        return studentRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Student not found with ID: " + id));
    }

    // 4. UPDATE - Update Student
    @PutMapping("/{id}")
    public StudentEntity updateStudent(
            @PathVariable Long id,
            @RequestBody StudentEntity updatedStudent) {

        StudentEntity student = studentRepository.findById(id)
                .orElseThrow(() ->
                    new RuntimeException("Student not found with ID: " + id));

        student.setName(updatedStudent.getName());
        student.setEmail(updatedStudent.getEmail());
        student.setCourse(updatedStudent.getCourse());
        student.setAge(updatedStudent.getAge());

        return studentRepository.save(student);
    }

    // 5. DELETE - Delete Student
    @DeleteMapping("/{id}")
    public String deleteStudent(
            @PathVariable Long id) {

        if (!studentRepository.existsById(id)) {
            throw new RuntimeException("Student not found with ID: " + id);
        }

        studentRepository.deleteById(id);

        return "Student deleted successfully with ID: " + id;
    }
}
