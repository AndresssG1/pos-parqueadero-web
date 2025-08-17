# ---- build ----
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
# Copiamos primero el pom para aprovechar la cache
COPY pom.xml .
# (Opcional) bajar dependencias sin el código para cacheo
RUN mvn -q -DskipTests dependency:go-offline

# Ahora copiamos el código
COPY src ./src
RUN mvn -q -DskipTests package

# ---- run ----
FROM eclipse-temurin:21-jre
WORKDIR /app
COPY --from=build /app/target/*.jar /app/app.jar
EXPOSE 8080
ENTRYPOINT ["java","-jar","/app/app.jar"]
