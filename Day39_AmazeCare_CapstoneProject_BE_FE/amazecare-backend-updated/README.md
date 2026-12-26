# AmazeCare - Hospital Management System (Backend)

Spring Boot 3.3.5 + Java 17 + MySQL backend for the Hexaware AmazeCare case study.

## Tech
- Spring Web, Spring Data JPA, Bean Validation
- MySQL (ORM via Hibernate)
- Lombok
- springdoc-openapi (Swagger UI)
- JUnit 5 + Mockito (unit tests)

## Run in IntelliJ
1. Open the folder as a Maven project (IntelliJ auto-detects `pom.xml`).
2. Enable annotation processing for Lombok: Settings > Build, Execution, Deployment > Compiler > Annotation Processors > Enable. Install the Lombok plugin if prompted.
3. Set Project SDK to Java 17.
4. Update MySQL credentials in `src/main/resources/application.properties` (username/password). DB `amazecare` is auto-created.
5. Run `AmazeCareApplication`.

## Swagger
http://localhost:8080/swagger-ui.html

## Entities
Patient, Doctor, Appointment, MedicalRecord, AppUser (users).

## Architecture (Employee-style DTO pattern)
entity -> dto -> repository -> service (interface) -> serviceimpl -> controller
- Service takes DTO in, converts DTO->entity to save, converts entity->DTO on read.
- `@Service @Transactional`, field injection with `@Autowired`.

## Query types per requirement
- Derived queries: findBySpecialty, findByGender, findByStatus, etc.
- JPQL/HQL: findAllSortedByName, findByDesignationSorted, findByDoctorId, findByPatientId
- JPQL DML (@Modifying): updateContact, updateDesignation, updateStatus
- Native SQL: findBySpecialtyNative, findByGenderNative, countByStatusNative

## Tests
`mvn test` - 7 unit tests (Mockito) on the service layer, all passing.
