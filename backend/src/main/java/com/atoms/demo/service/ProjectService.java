package com.atoms.demo.service;

import com.atoms.demo.dto.ProjectDTO;
import com.atoms.demo.model.Project;
import com.atoms.demo.model.Team;
import com.atoms.demo.repository.ProjectRepository;
import com.atoms.demo.repository.TeamRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ProjectService {

    private final ProjectRepository projectRepository;
    private final TeamRepository teamRepository;

    public ProjectService(ProjectRepository projectRepository, TeamRepository teamRepository) {
        this.projectRepository = projectRepository;
        this.teamRepository = teamRepository;
    }

    @Transactional
    public ProjectDTO createProject(ProjectDTO projectDTO) {
        Team team = teamRepository.findById(projectDTO.getTeamId())
                .orElseThrow(() -> new EntityNotFoundException("Team not found with id: " + projectDTO.getTeamId()));

        Project project = new Project();
        project.setName(projectDTO.getName());
        project.setDescription(projectDTO.getDescription());
        project.setTeam(team);

        Project savedProject = projectRepository.save(project);
        return convertToDTO(savedProject);
    }

    public ProjectDTO getProjectById(Long id) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Project not found with id: " + id));
        return convertToDTO(project);
    }

    public List<ProjectDTO> getProjectsByTeam(Long teamId) {
        return projectRepository.findByTeamId(teamId)
                .stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public ProjectDTO updateProject(ProjectDTO projectDTO) {
        Project project = projectRepository.findById(projectDTO.getId())
                .orElseThrow(() -> new EntityNotFoundException("Project not found with id: " + projectDTO.getId()));

        project.setName(projectDTO.getName());
        project.setDescription(projectDTO.getDescription());

        // Update team if necessary
        if (projectDTO.getTeamId() != null && !projectDTO.getTeamId().equals(project.getTeam().getId())) {
            Team team = teamRepository.findById(projectDTO.getTeamId())
                    .orElseThrow(() -> new EntityNotFoundException("Team not found with id: " + projectDTO.getTeamId()));
            project.setTeam(team);
        }

        Project updatedProject = projectRepository.save(project);
        return convertToDTO(updatedProject);
    }

    @Transactional
    public void deleteProject(Long id) {
        if (!projectRepository.existsById(id)) {
            throw new EntityNotFoundException("Project not found with id: " + id);
        }
        projectRepository.deleteById(id);
    }

    private ProjectDTO convertToDTO(Project project) {
        ProjectDTO dto = new ProjectDTO();
        dto.setId(project.getId());
        dto.setName(project.getName());
        dto.setDescription(project.getDescription());
        dto.setTeamId(project.getTeam().getId());
        dto.setCreatedAt(project.getCreatedAt());
        dto.setUpdatedAt(project.getUpdatedAt());
        return dto;
    }
}