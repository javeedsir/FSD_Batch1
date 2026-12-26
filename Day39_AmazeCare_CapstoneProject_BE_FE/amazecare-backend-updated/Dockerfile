# ---- Stage 1: build the jar with Maven ----
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
# Download dependencies first (separate layer) so re-builds are fast when only source changes
RUN mvn dependency:go-offline -B
COPY src ./src
RUN mvn clean package -DskipTests -B

# ---- Stage 2: run the jar on a small JRE-only image ----
FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/target/amazecare-hms-1.0.0.jar app.jar

EXPOSE 8080

# All the real config (DB host, mail, google client id, etc.) is injected as
# environment variables at "docker run" time - see the -e flags in the run command.
ENTRYPOINT ["java", "-jar", "app.jar"]
