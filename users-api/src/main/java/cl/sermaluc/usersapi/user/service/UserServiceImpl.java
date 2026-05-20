package cl.sermaluc.usersapi.user.service;

import cl.sermaluc.usersapi.shared.exception.DuplicateFieldException;
import cl.sermaluc.usersapi.shared.exception.ResourceNotFoundException;
import cl.sermaluc.usersapi.user.domain.User;
import cl.sermaluc.usersapi.user.dto.UserRequestDto;
import cl.sermaluc.usersapi.user.dto.UserResponseDto;
import cl.sermaluc.usersapi.user.dto.UserUpdateDto;
import cl.sermaluc.usersapi.user.mapper.UserMapper;
import cl.sermaluc.usersapi.user.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class UserServiceImpl implements UserService {

    private static final Logger log = LoggerFactory.getLogger(UserServiceImpl.class);

    private final UserRepository userRepository;

    public UserServiceImpl(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    @Transactional(readOnly = true)
    public List<UserResponseDto> findAll() {
        log.debug("obteniendo todos los usuarios");
        return userRepository.findAllUsers();
    }

    @Override
    @Transactional(readOnly = true)
    public UserResponseDto findById(Long id) {
        log.debug("buscando usuario con id={}", id);
        return userRepository.findUserById(id)
            .orElseThrow(() -> new ResourceNotFoundException("usuario no encontrado con id: " + id));
    }

    @Override
    @Transactional
    public UserResponseDto create(UserRequestDto dto) {
        log.debug("creando usuario con email={}", dto.email());
        List<String> errors = new ArrayList<>();
        if (userRepository.existsByRut(dto.rut())) {
            errors.add("El RUT ya está registrado");
        }
        if (userRepository.existsByEmail(dto.email())) {
            errors.add("El correo electrónico ya está registrado");
        }
        if (!errors.isEmpty()) {
            throw new DuplicateFieldException(errors);
        }
        User saved = userRepository.save(UserMapper.toEntity(dto));
        log.info("usuario creado id={}", saved.getId());
        return userRepository.findUserById(saved.getId()).orElseThrow();
    }

    @Override
    @Transactional
    public UserResponseDto update(Long id, UserUpdateDto dto) {
        log.debug("actualizando usuario con id={}", id);
        User user = userRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("usuario no encontrado con id: " + id));

        List<String> errors = new ArrayList<>();
        if (!user.getRut().equals(dto.rut()) && userRepository.existsByRut(dto.rut())) {
            errors.add("El RUT ya está registrado");
        }
        if (!user.getEmail().equalsIgnoreCase(dto.email()) && userRepository.existsByEmail(dto.email())) {
            errors.add("El correo electrónico ya está registrado");
        }
        if (!errors.isEmpty()) {
            throw new DuplicateFieldException(errors);
        }

        UserMapper.updateEntity(user, dto);
        User saved = userRepository.save(user);
        log.info("usuario actualizado con id={}", saved.getId());
        return userRepository.findUserById(saved.getId()).orElseThrow();
    }

    @Override
    @Transactional
    public void delete(Long id) {
        log.debug("eliminando usuario con id={}", id);
        User user = userRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("usuario no encontrado con id: " + id));
        userRepository.delete(user);
        log.info("usuario eliminado con id={}", id);
    }
}
