# Banco de Ejemplos Interactivos para _Statistical Rethinking_

A continuación se presenta una lista de ejemplos de código R de alta calidad, organizados por módulo del libro. Cada ejemplo incluye los paquetes necesarios, la fuente de datos y el código completo para generar visualizaciones. El objetivo es que estos ejemplos sean ejecutables directamente en el navegador a través de WebR y sirvan como material didáctico para el curso interactivo.

---

## Módulo 1: Fundamentos Filosóficos y Conceptuales (Capítulos 1-3)

### Ejemplo 1.1: El Jardín de los Caminos que Bifurcan (Capítulo 2)

**Paquetes**: `rethinking` (para `replicate` y utilidades), `ggplot2`, `dplyr`

**Datos**: Simulados

**Código**:


```r

library(rethinking)
library(ggplot2)
library(dplyr)
# Simular el experimento de la bolsa de canicas
# Conjeturas: número de canicas azules en la bolsa (0 a 4)
conjeturas <- 0:4
# Número de formas de obtener la secuencia ●○● para cada conjetura
# (cálculo manual basado en el libro)
caminos <- c(0, 3, 8, 9, 0)
# Calcular probabilidades posteriores (asumiendo previa uniforme)
posterior <- caminos / sum(caminos)
# Crear data frame para graficar
df <- data.frame(
  conjetura = conjeturas,
  probabilidad = posterior
)
# Visualizar
ggplot(df, aes(x = conjetura, y = probabilidad)) +
  geom_col(fill = "steelblue", alpha = 0.7) +
  labs(
    title = "Distribución Posterior de la Proporción de Canicas Azules",
    subtitle = "Datos: ●○● (3 extracciones con reemplazo)",
    x = "Número de canicas azules (de 4)",
    y = "Probabilidad posterior"
  ) +
  theme_minimal()
```
**Salida esperada**: Gráfico de barras mostrando la distribución posterior.

---

### Ejemplo 1.2: Actualización Bayesiana Secuencial (Capítulo 2)

**Paquetes**: `rethinking`, `ggplot2`, `tidyr`

**Datos**: Simulados

**Código**:

```r

library(rethinking)
library(ggplot2)
library(tidyr)
# Función para actualizar la posterior con cada observación
actualizar_bayes <- function(prior, likelihood) {
  posterior <- prior * likelihood
  posterior / sum(posterior)
}
# Definir grid de parámetros (proporción de agua)
p_grid <- seq(0, 1, length.out = 100)
# Prior uniforme
prior <- rep(1, length(p_grid))
# Datos: secuencia de observaciones (W = agua, L = tierra)
datos <- c("W", "L", "W", "W", "W", "L", "W", "L", "W")
# Inicializar lista para almacenar posteriores
posteriores <- list()
posteriores[[1]] <- prior / sum(prior)
# Actualizar secuencialmente
for (i in seq_along(datos)) {
  # Verosimilitud: si es W, p; si es L, 1-p
  likelihood <- if (datos[i] == "W") p_grid else (1 - p_grid)
  posterior_actual <- actualizar_bayes(posteriores[[i]], likelihood)
  posteriores[[i + 1]] <- posterior_actual
}
# Crear data frame para visualización
df_posteriores <- data.frame(
  p = p_grid,
  setNames(as.data.frame(posteriores), c("Inicial", paste0("n=", 1:length(datos))))
) %>%
  pivot_longer(cols = -p, names_to = "iteracion", values_to = "densidad")
# Graficar evolución
ggplot(df_posteriores, aes(x = p, y = densidad, color = iteracion)) +
  geom_line(alpha = 0.7) +
  labs(
    title = "Actualización Bayesiana Secuencial",
    subtitle = "Distribución posterior de la proporción de agua",
    x = "Proporción de agua (p)",
    y = "Densidad posterior"
  ) +
  theme_minimal() +
  theme(legend.position = "right")
```
**Salida esperada**: Gráfico con múltiples curvas que muestran cómo la posterior se va actualizando con cada observación.

---

### Ejemplo 1.3: Aproximación por Cuadrícula vs. MCMC (Capítulo 3)

**Paquetes**: `rethinking`, `ggplot2`, `patchwork`

**Datos**: Simulados

**Código**:

```r

library(rethinking)
library(ggplot2)
library(patchwork)
# Datos: 6 caras en 9 lanzamientos
w <- 6
n <- 9
# Aproximación por cuadrícula
p_grid <- seq(0, 1, length.out = 100)
prior <- rep(1, 100)
likelihood <- dbinom(w, size = n, prob = p_grid)
posterior_grid <- likelihood * prior
posterior_grid <- posterior_grid / sum(posterior_grid)
# Muestreo de la posterior (simulación de MCMC)
set.seed(123)
samples <- sample(p_grid, prob = posterior_grid, size = 1e4, replace = TRUE)
# Crear data frames
df_grid <- data.frame(p = p_grid, densidad = posterior_grid)
df_mcmc <- data.frame(p = samples)
# Gráfico 1: Aproximación por cuadrícula
g1 <- ggplot(df_grid, aes(x = p, y = densidad)) +
  geom_line(color = "steelblue", size = 1) +
  labs(
    title = "Aproximación por Cuadrícula",
    x = "p", y = "Densidad"
  ) +
  theme_minimal()
# Gráfico 2: Histograma de muestras MCMC
g2 <- ggplot(df_mcmc, aes(x = p)) +
  geom_histogram(aes(y = after_stat(density)), bins = 30, 
                 fill = "darkorange", alpha = 0.7) +
  labs(
    title = "Muestras MCMC",
    x = "p", y = "Densidad"
  ) +
  theme_minimal()
# Combinar
g1 + g2 + plot_annotation(
  title = "Comparación: Aproximación por Cuadrícula vs. MCMC",
  subtitle = "6 caras en 9 lanzamientos"
)
```
**Salida esperada**: Dos gráficos lado a lado mostrando la aproximación por cuadrícula y el histograma de las muestras MCMC, que deberían ser muy similares.

---

## Módulo 2: Modelos Lineales (Capítulos 4-5)

### Ejemplo 2.1: Regresión Lineal Simple con Datos !Kung (Capítulo 4)

**Paquetes**: `rethinking`, `ggplot2`, `dplyr`

**Datos**: `Howell1` (del paquete `rethinking`)

**Código**:

```r

library(rethinking)
library(ggplot2)
library(dplyr)
# Cargar datos
data(Howell1)
d <- Howell1
# Filtrar adultos (edad >= 18)
d_adult <- d %>% filter(age >= 18)
# Estandarizar peso
d_adult$weight_s <- (d_adult$weight - mean(d_adult$weight)) / sd(d_adult$weight)
# Ajustar modelo con MAP
modelo <- map(
  alist(
    height ~ dnorm(mu, sigma),
    mu <- a + b * weight_s,
    a ~ dnorm(178, 100),
    b ~ dnorm(0, 10),
    sigma ~ dunif(0, 50)
  ),
  data = d_adult
)
# Extraer muestras de la posterior
post <- extract.samples(modelo)
# Crear data frame con predicciones
weight_seq <- seq(-2.5, 3, length.out = 50)
mu <- sapply(weight_seq, function(w) post$a + post$b * w)
mu_mean <- apply(mu, 2, mean)
mu_PI <- apply(mu, 2, PI, prob = 0.89)
df_pred <- data.frame(
  weight_s = weight_seq,
  mu_mean = mu_mean,
  lower = mu_PI[1, ],
  upper = mu_PI[2, ]
)
# Gráfico
ggplot(d_adult, aes(x = weight_s, y = height)) +
  geom_point(alpha = 0.5, color = "gray40") +
  geom_ribbon(data = df_pred, aes(x = weight_s, ymin = lower, ymax = upper),
              fill = "steelblue", alpha = 0.3) +
  geom_line(data = df_pred, aes(x = weight_s, y = mu_mean),
            color = "steelblue", size = 1.2) +
  labs(
    title = "Relación entre Peso y Altura en Adultos !Kung",
    subtitle = "Regresión Lineal Bayesiana con intervalo del 89%",
    x = "Peso estandarizado",
    y = "Altura (cm)"
  ) +
  theme_minimal()
```
**Salida esperada**: Gráfico de dispersión con la recta de regresión y su intervalo de credibilidad.

---

### Ejemplo 2.2: Regresión Múltiple y Asociación Espuria (Capítulo 5)

**Paquetes**: `rethinking`, `ggplot2`, `dplyr`, `GGally`

**Datos**: `WaffleDivorce` (del paquete `rethinking`)

**Código**:

```r

library(rethinking)
library(ggplot2)
library(dplyr)
library(GGally)
# Cargar datos
data(WaffleDivorce)
d <- WaffleDivorce
# Estandarizar predictores
d <- d %>%
  mutate(
    MedianAgeMarriage_s = (MedianAgeMarriage - mean(MedianAgeMarriage)) / sd(MedianAgeMarriage),
    Marriage_s = (Marriage - mean(Marriage)) / sd(Marriage)
  )
# Ajustar modelos
# Modelo 1: solo edad al matrimonio
m1 <- map(
  alist(
    Divorce ~ dnorm(mu, sigma),
    mu <- a + bA * MedianAgeMarriage_s,
    a ~ dnorm(10, 10),
    bA ~ dnorm(0, 1),
    sigma ~ dunif(0, 10)
  ),
  data = d
)
# Modelo 2: solo tasa de matrimonio
m2 <- map(
  alist(
    Divorce ~ dnorm(mu, sigma),
    mu <- a + bR * Marriage_s,
    a ~ dnorm(10, 10),
    bR ~ dnorm(0, 1),
    sigma ~ dunif(0, 10)
  ),
  data = d
)
# Modelo 3: ambos predictores
m3 <- map(
  alist(
    Divorce ~ dnorm(mu, sigma),
    mu <- a + bA * MedianAgeMarriage_s + bR * Marriage_s,
    a ~ dnorm(10, 10),
    bA ~ dnorm(0, 1),
    bR ~ dnorm(0, 1),
    sigma ~ dunif(0, 10)
  ),
  data = d
)
# Comparar modelos
comparacion <- compare(m1, m2, m3)
print(comparacion)
# Visualizar coeficientes
coeftab_plot <- plot(coeftab(m1, m2, m3))
print(coeftab_plot)
# Gráfico de dispersión con predicciones
# Para el modelo 3, manteniendo Marriage_s en su media
A_seq <- seq(-3, 3.5, length.out = 30)
pred_data <- data.frame(
  MedianAgeMarriage_s = A_seq,
  Marriage_s = 0
)
mu <- link(m3, data = pred_data)
mu_mean <- apply(mu, 2, mean)
mu_PI <- apply(mu, 2, PI, prob = 0.89)
df_pred <- data.frame(
  A = A_seq,
  mean = mu_mean,
  lower = mu_PI[1, ],
  upper = mu_PI[2, ]
)
ggplot(d, aes(x = MedianAgeMarriage_s, y = Divorce)) +
  geom_point(alpha = 0.6, color = "gray40") +
  geom_ribbon(data = df_pred, aes(x = A, ymin = lower, ymax = upper),
              fill = "steelblue", alpha = 0.3) +
  geom_line(data = df_pred, aes(x = A, y = mean),
            color = "steelblue", size = 1.2) +
  labs(
    title = "Efecto de la Edad al Matrimonio sobre la Tasa de Divorcio",
    subtitle = "Controlando por Tasa de Matrimonio",
    x = "Edad al Matrimonio (estandarizada)",
    y = "Tasa de Divorcio"
  ) +
  theme_minimal()
```
**Salida esperada**: Tabla de comparación de modelos, gráfico de coeficientes y curva de regresión para el modelo completo.

---

### Ejemplo 2.3: Enmascaramiento (Masking) en Datos de Leche de Primates (Capítulo 5)

**Paquetes**: `rethinking`, `ggplot2`, `dplyr`, `patchwork`

**Datos**: `milk` (del paquete `rethinking`)

**Código**:

```r

library(rethinking)
library(ggplot2)
library(dplyr)
library(patchwork)
# Cargar datos
data(milk)
d <- milk
# Limpiar datos (eliminar NAs)
d_clean <- d[complete.cases(d), ]
# Transformar variables
d_clean <- d_clean %>%
  mutate(
    neocortex = neocortex.perc / 100,
    log_mass = log(mass)
  )
# Modelo 1: neocórtex solo
m1 <- map(
  alist(
    kcal.per.g ~ dnorm(mu, sigma),
    mu <- a + bn * neocortex,
    a ~ dnorm(0, 100),
    bn ~ dnorm(0, 1),
    sigma ~ dunif(0, 1)
  ),
  data = d_clean
)
# Modelo 2: log(masa) solo
m2 <- map(
  alist(
    kcal.per.g ~ dnorm(mu, sigma),
    mu <- a + bm * log_mass,
    a ~ dnorm(0, 100),
    bm ~ dnorm(0, 1),
    sigma ~ dunif(0, 1)
  ),
  data = d_clean
)
# Modelo 3: ambos
m3 <- map(
  alist(
    kcal.per.g ~ dnorm(mu, sigma),
    mu <- a + bn * neocortex + bm * log_mass,
    a ~ dnorm(0, 100),
    bn ~ dnorm(0, 1),
    bm ~ dnorm(0, 1),
    sigma ~ dunif(0, 1)
  ),
  data = d_clean
)
# Extraer muestras para predicciones
post_m3 <- extract.samples(m3)
# Predicciones para neocórtex (manteniendo log_mass en su media)
neocortex_seq <- seq(0.5, 0.8, length.out = 30)
mean_log_mass <- mean(d_clean$log_mass)
mu <- sapply(neocortex_seq, function(n) {
  post_m3$a + post_m3$bn * n + post_m3$bm * mean_log_mass
})
mu_mean <- apply(mu, 2, mean)
mu_PI <- apply(mu, 2, PI, prob = 0.89)
df_pred_n <- data.frame(
  neocortex = neocortex_seq,
  mean = mu_mean,
  lower = mu_PI[1, ],
  upper = mu_PI[2, ]
)
# Gráfico 1: neocórtex vs kcal
g1 <- ggplot(d_clean, aes(x = neocortex, y = kcal.per.g)) +
  geom_point(size = 3, color = "darkorange") +
  geom_ribbon(data = df_pred_n, aes(x = neocortex, ymin = lower, ymax = upper),
              fill = "steelblue", alpha = 0.3) +
  geom_line(data = df_pred_n, aes(x = neocortex, y = mean),
            color = "steelblue", size = 1.2) +
  labs(
    title = "Efecto del Neocórtex (controlando por masa)",
    x = "Proporción de neocórtex",
    y = "kcal por gramo"
  ) +
  theme_minimal()
# Gráfico 2: log_masa vs kcal
log_mass_seq <- seq(-2, 4, length.out = 30)
mean_neocortex <- mean(d_clean$neocortex)
mu <- sapply(log_mass_seq, function(m) {
  post_m3$a + post_m3$bn * mean_neocortex + post_m3$bm * m
})
mu_mean <- apply(mu, 2, mean)
mu_PI <- apply(mu, 2, PI, prob = 0.89)
df_pred_m <- data.frame(
  log_mass = log_mass_seq,
  mean = mu_mean,
  lower = mu_PI[1, ],
  upper = mu_PI[2, ]
)
g2 <- ggplot(d_clean, aes(x = log_mass, y = kcal.per.g)) +
  geom_point(size = 3, color = "darkorange") +
  geom_ribbon(data = df_pred_m, aes(x = log_mass, ymin = lower, ymax = upper),
              fill = "steelblue", alpha = 0.3) +
  geom_line(data = df_pred_m, aes(x = log_mass, y = mean),
            color = "steelblue", size = 1.2) +
  labs(
    title = "Efecto de la Masa (controlando por neocórtex)",
    x = "log(masa corporal)",
    y = "kcal por gramo"
  ) +
  theme_minimal()
# Combinar
g1 + g2 + plot_annotation(
  title = "Enmascaramiento en Datos de Leche de Primates",
  subtitle = "El efecto de cada predictor se revela al incluirlos conjuntamente"
)

**Salida esperada**: Dos gráficos que muestran los efectos parciales de neocórtex y masa corporal sobre el contenido calórico de la leche.

---

## Módulo 3: Sobreajuste, Regularización y Criterios de Información (Capítulo 6)

### Ejemplo 3.1: Comparación de Modelos con WAIC (Capítulo 6)

**Paquetes**: `rethinking`, `ggplot2`, `dplyr`

**Datos**: `milk` (del paquete `rethinking`)

**Código**:

r

library(rethinking)
library(ggplot2)
library(dplyr)
# Cargar datos
data(milk)
d <- milk[complete.cases(milk), ]
d <- d %>%
  mutate(
    neocortex = neocortex.perc / 100,
    log_mass = log(mass)
  )
# Modelo 1: solo intercepto
m1 <- map(
  alist(
    kcal.per.g ~ dnorm(mu, exp(log_sigma)),
    mu <- a,
    a ~ dnorm(0, 10),
    log_sigma ~ dnorm(0, 1)
  ),
  data = d
)
# Modelo 2: neocórtex
m2 <- map(
  alist(
    kcal.per.g ~ dnorm(mu, exp(log_sigma)),
    mu <- a + bn * neocortex,
    a ~ dnorm(0, 10),
    bn ~ dnorm(0, 1),
    log_sigma ~ dnorm(0, 1)
  ),
  data = d
)
# Modelo 3: log_masa
m3 <- map(
  alist(
    kcal.per.g ~ dnorm(mu, exp(log_sigma)),
    mu <- a + bm * log_mass,
    a ~ dnorm(0, 10),
    bm ~ dnorm(0, 1),
    log_sigma ~ dnorm(0, 1)
  ),
  data = d
)
# Modelo 4: ambos
m4 <- map(
  alist(
    kcal.per.g ~ dnorm(mu, exp(log_sigma)),
    mu <- a + bn * neocortex + bm * log_mass,
    a ~ dnorm(0, 10),
    bn ~ dnorm(0, 1),
    bm ~ dnorm(0, 1),
    log_sigma ~ dnorm(0, 1)
  ),
  data = d
)
# Comparar con WAIC
comparacion <- compare(m1, m2, m3, m4)
print(comparacion)
# Visualizar comparación
plot(comparacion)
# Pesos de Akaike
weights <- comparacion@output$weight
names(weights) <- c("m4", "m1", "m3", "m2")  # orden según compare
print(weights)
# Predicciones del modelo con mejor WAIC (m4)
post <- extract.samples(m4)
# Predicciones para neocórtex
neocortex_seq <- seq(0.5, 0.8, length.out = 30)
mean_log_mass <- mean(d$log_mass)
mu <- sapply(neocortex_seq, function(n) {
  post$a + post$bn * n + post$bm * mean_log_mass
})
mu_mean <- apply(mu, 2, mean)
mu_PI <- apply(mu, 2, PI, prob = 0.89)
df_pred <- data.frame(
  neocortex = neocortex_seq,
  mean = mu_mean,
  lower = mu_PI[1, ],
  upper = mu_PI[2, ]
)
ggplot(d, aes(x = neocortex, y = kcal.per.g)) +
  geom_point(size = 3, color = "darkorange") +
  geom_ribbon(data = df_pred, aes(x = neocortex, ymin = lower, ymax = upper),
              fill = "steelblue", alpha = 0.3) +
  geom_line(data = df_pred, aes(x = neocortex, y = mean),
            color = "steelblue", size = 1.2) +
  labs(
    title = "Mejor Modelo según WAIC",
    subtitle = "Predicciones del modelo con neocórtex y log(masa)",
    x = "Proporción de neocórtex",
    y = "kcal por gramo"
  ) +
  theme_minimal()
```
**Salida esperada**: Tabla de comparación WAIC, gráfico de la comparación y predicciones del mejor modelo.

---

### Ejemplo 3.2: Regularización y Sobreajuste (Capítulo 6)

**Paquetes**: `rethinking`, `ggplot2`, `dplyr`

**Datos**: Simulados

**Código**:

```r

library(rethinking)
library(ggplot2)
library(dplyr)
# Simular datos
set.seed(123)
N <- 30
x <- runif(N, -2, 2)
y <- 0.5 * x + rnorm(N, 0, 0.5)
# Ajustar modelos con diferente regularización
# Modelo sin regularización (prior plano)
m_flat <- map(
  alist(
    y ~ dnorm(mu, sigma),
    mu <- a + b * x,
    a ~ dnorm(0, 100),
    b ~ dnorm(0, 100),
    sigma ~ dunif(0, 10)
  ),
  data = data.frame(x = x, y = y)
)
# Modelo con regularización fuerte
m_reg <- map(
  alist(
    y ~ dnorm(mu, sigma),
    mu <- a + b * x,
    a ~ dnorm(0, 100),
    b ~ dnorm(0, 0.5),
    sigma ~ dunif(0, 10)
  ),
  data = data.frame(x = x, y = y)
)
# Extraer muestras
post_flat <- extract.samples(m_flat)
post_reg <- extract.samples(m_reg)
# Predicciones
x_seq <- seq(-2.5, 2.5, length.out = 50)
mu_flat <- sapply(x_seq, function(xv) post_flat$a + post_flat$b * xv)
mu_reg <- sapply(x_seq, function(xv) post_reg$a + post_reg$b * xv)
mu_flat_mean <- apply(mu_flat, 2, mean)
mu_flat_PI <- apply(mu_flat, 2, PI, prob = 0.89)
mu_reg_mean <- apply(mu_reg, 2, mean)
mu_reg_PI <- apply(mu_reg, 2, PI, prob = 0.89)
df_pred <- data.frame(
  x = x_seq,
  flat_mean = mu_flat_mean,
  flat_lower = mu_flat_PI[1, ],
  flat_upper = mu_flat_PI[2, ],
  reg_mean = mu_reg_mean,
  reg_lower = mu_reg_PI[1, ],
  reg_upper = mu_reg_PI[2, ]
)
# Gráfico comparativo
ggplot(df_pred, aes(x = x)) +
  # Datos
  geom_point(data = data.frame(x = x, y = y), aes(x = x, y = y),
             alpha = 0.6, color = "gray40") +
  # Modelo sin regularización
  geom_ribbon(aes(ymin = flat_lower, ymax = flat_upper),
              fill = "red", alpha = 0.2) +
  geom_line(aes(y = flat_mean), color = "red", size = 1) +
  # Modelo con regularización
  geom_ribbon(aes(ymin = reg_lower, ymax = reg_upper),
              fill = "steelblue", alpha = 0.2) +
  geom_line(aes(y = reg_mean), color = "steelblue", size = 1) +
  labs(
    title = "Efecto de la Regularización en la Estimación",
    subtitle = "Rojo: sin regularización | Azul: con regularización fuerte",
    x = "x",
    y = "y"
  ) +
  theme_minimal()
```
**Salida esperada**: Gráfico comparativo mostrando cómo la regularización reduce la varianza de las estimaciones.

---

## Módulo 4: Interacciones (Capítulo 7)

### Ejemplo 4.1: Interacción entre Rugosidad y Continente (Capítulo 7)

**Paquetes**: `rethinking`, `ggplot2`, `dplyr`, `patchwork`

**Datos**: `rugged` (del paquete `rethinking`)

**Código**:

```r

library(rethinking)
library(ggplot2)
library(dplyr)
library(patchwork)
# Cargar datos
data(rugged)
d <- rugged
d$log_gdp <- log(d$rgdppc_2000)
d <- d[complete.cases(d$rgdppc_2000), ]
# Modelo con interacción
m <- map(
  alist(
    log_gdp ~ dnorm(mu, sigma),
    mu <- a + bR * rugged + bA * cont_africa + bAR * rugged * cont_africa,
    a ~ dnorm(8, 100),
    bR ~ dnorm(0, 1),
    bA ~ dnorm(0, 1),
    bAR ~ dnorm(0, 1),
    sigma ~ dunif(0, 10)
  ),
  data = d
)
# Extraer muestras
post <- extract.samples(m)
# Predicciones para África y no-África
rugged_seq <- seq(0, 6, length.out = 50)
# Para África (cont_africa = 1)
mu_africa <- sapply(rugged_seq, function(r) {
  post$a + post$bR * r + post$bA * 1 + post$bAR * r * 1
})
mu_africa_mean <- apply(mu_africa, 2, mean)
mu_africa_PI <- apply(mu_africa, 2, PI, prob = 0.89)
# Para no-África (cont_africa = 0)
mu_not_africa <- sapply(rugged_seq, function(r) {
  post$a + post$bR * r + post$bA * 0 + post$bAR * r * 0
})
mu_not_mean <- apply(mu_not_africa, 2, mean)
mu_not_PI <- apply(mu_not_africa, 2, PI, prob = 0.89)
df_pred <- data.frame(
  rugged = rugged_seq,
  africa_mean = mu_africa_mean,
  africa_lower = mu_africa_PI[1, ],
  africa_upper = mu_africa_PI[2, ],
  not_mean = mu_not_mean,
  not_lower = mu_not_PI[1, ],
  not_upper = mu_not_PI[2, ]
)
# Gráfico 1: África
g1 <- ggplot() +
  geom_point(data = d[d$cont_africa == 1, ],
             aes(x = rugged, y = log_gdp),
             color = "darkorange", alpha = 0.7, size = 2) +
  geom_ribbon(data = df_pred, aes(x = rugged, ymin = africa_lower, ymax = africa_upper),
              fill = "darkorange", alpha = 0.3) +
  geom_line(data = df_pred, aes(x = rugged, y = africa_mean),
            color = "darkorange", size = 1.2) +
  labs(
    title = "África",
    x = "Índice de Rugosidad",
    y = "log(PIB per cápita)"
  ) +
  theme_minimal()
# Gráfico 2: No-África
g2 <- ggplot() +
  geom_point(data = d[d$cont_africa == 0, ],
             aes(x = rugged, y = log_gdp),
             color = "steelblue", alpha = 0.7, size = 2) +
  geom_ribbon(data = df_pred, aes(x = rugged, ymin = not_lower, ymax = not_upper),
              fill = "steelblue", alpha = 0.3) +
  geom_line(data = df_pred, aes(x = rugged, y = not_mean),
            color = "steelblue", size = 1.2) +
  labs(
    title = "Fuera de África",
    x = "Índice de Rugosidad",
    y = "log(PIB per cápita)"
  ) +
  theme_minimal()
# Combinar
g1 + g2 + plot_annotation(
  title = "Interacción entre Rugosidad y Continente",
  subtitle = "El efecto de la rugosidad sobre el PIB depende de si el país está en África"
)
```
**Salida esperada**: Dos gráficos mostrando la relación entre rugosidad y PIB, con pendientes opuestas en África y fuera de ella.

---

### Ejemplo 4.2: Interacción Continua-Continua (Tulipanes) (Capítulo 7)

**Paquetes**: `rethinking`, `ggplot2`, `dplyr`

**Datos**: `tulips` (del paquete `rethinking`)

**Código**:

```r

library(rethinking)
library(ggplot2)
library(dplyr)
# Cargar datos
data(tulips)
d <- tulips
# Centrar predictores
d <- d %>%
  mutate(
    water_c = water - mean(water),
    shade_c = shade - mean(shade)
  )
# Modelo con interacción
m <- map(
  alist(
    blooms ~ dnorm(mu, sigma),
    mu <- a + bW * water_c + bS * shade_c + bWS * water_c * shade_c,
    a ~ dnorm(130, 100),
    bW ~ dnorm(0, 100),
    bS ~ dnorm(0, 100),
    bWS ~ dnorm(0, 100),
    sigma ~ dunif(0, 100)
  ),
  data = d,
  start = list(a = mean(d$blooms), bW = 0, bS = 0, bWS = 0, sigma = sd(d$blooms))
)
# Extraer muestras
post <- extract.samples(m)
# Predicciones para diferentes niveles de agua
shade_seq <- seq(-1, 1, length.out = 30)
water_levels <- c(-1, 0, 1)
# Crear data frame para predicciones
df_pred <- data.frame()
for (w in water_levels) {
  mu <- sapply(shade_seq, function(s) {
    post$a + post$bW * w + post$bS * s + post$bWS * w * s
  })
  mu_mean <- apply(mu, 2, mean)
  mu_PI <- apply(mu, 2, PI, prob = 0.89)
  
  df_temp <- data.frame(
    shade = shade_seq,
    water = w,
    mean = mu_mean,
    lower = mu_PI[1, ],
    upper = mu_PI[2, ]
  )
  df_pred <- rbind(df_pred, df_temp)
}
# Gráfico con facetas
ggplot(df_pred, aes(x = shade, y = mean)) +
  geom_ribbon(aes(ymin = lower, ymax = upper, fill = factor(water)), alpha = 0.2) +
  geom_line(aes(color = factor(water)), size = 1.2) +
  # Datos reales
  geom_point(data = d, aes(x = shade_c, y = blooms, color = factor(water_c)),
             alpha = 0.6, size = 2) +
  facet_wrap(~ water, labeller = labeller(water = function(x) paste("Agua =", x))) +
  labs(
    title = "Interacción entre Agua y Sombra en la Floración de Tulipanes",
    x = "Sombra (centrada)",
    y = "Número de flores",
    color = "Nivel de agua",
    fill = "Nivel de agua"
  ) +
  theme_minimal() +
  theme(legend.position = "bottom")
```
**Salida esperada**: Gráfico con facetas mostrando cómo la relación entre sombra y floración depende del nivel de agua.

---

## Módulo 5: Modelos Lineales Generalizados (Capítulos 9-11)

### Ejemplo 5.1: Regresión Logística con Chimpancés (Capítulo 10)

**Paquetes**: `rethinking`, `ggplot2`, `dplyr`

**Datos**: `chimpanzees` (del paquete `rethinking`)

**Código**:

```r

library(rethinking)
library(ggplot2)
library(dplyr)
# Cargar datos
data(chimpanzees)
d <- chimpanzees
# Modelo logístico
m <- map(
  alist(
    pulled_left ~ dbinom(1, p),
    logit(p) <- a + bp * prosoc_left,
    a ~ dnorm(0, 10),
    bp ~ dnorm(0, 10)
  ),
  data = d
)
# Extraer muestras
post <- extract.samples(m)
# Predicciones para prosoc_left = 0 y 1
prosoc_seq <- c(0, 1)
p_pred <- sapply(prosoc_seq, function(pl) {
  logistic(post$a + post$bp * pl)
})
p_mean <- apply(p_pred, 2, mean)
p_PI <- apply(p_pred, 2, PI, prob = 0.89)
df_pred <- data.frame(
  prosoc_left = prosoc_seq,
  mean = p_mean,
  lower = p_PI[1, ],
  upper = p_PI[2, ]
)
# Proporciones observadas
obs_prop <- d %>%
  group_by(prosoc_left) %>%
  summarise(prop = mean(pulled_left))
# Gráfico
ggplot() +
  geom_point(data = obs_prop, aes(x = prosoc_left, y = prop),
             size = 4, color = "darkorange") +
  geom_errorbar(data = df_pred, aes(x = prosoc_left, ymin = lower, ymax = upper),
                width = 0.1, color = "steelblue", size = 1) +
  geom_point(data = df_pred, aes(x = prosoc_left, y = mean),
             size = 4, color = "steelblue") +
  labs(
    title = "Regresión Logística: Elección de Palanca en Chimpancés",
    subtitle = "Probabilidad de tirar de la palanca izquierda",
    x = "Prosoc_left (0 = no, 1 = sí)",
    y = "Probabilidad"
  ) +
  theme_minimal()
```
**Salida esperada**: Gráfico de puntos con barras de error mostrando la probabilidad predicha y la observada.

---

### Ejemplo 5.2: Regresión de Poisson con Datos de Herramientas Oceánicas (Capítulo 10)

**Paquetes**: `rethinking`, `ggplot2`, `dplyr`

**Datos**: `Kline` (del paquete `rethinking`)

**Código**:

```r

library(rethinking)
library(ggplot2)
library(dplyr)
# Cargar datos
data(Kline)
d <- Kline
d <- d %>%
  mutate(
    log_pop = log(population),
    contact_high = ifelse(contact == "high", 1, 0)
  )
# Modelo de Poisson
m <- map(
  alist(
    total_tools ~ dpois(lambda),
    log(lambda) <- a + bp * log_pop + bc * contact_high,
    a ~ dnorm(0, 100),
    bp ~ dnorm(0, 1),
    bc ~ dnorm(0, 1)
  ),
  data = d
)
# Extraer muestras
post <- extract.samples(m)
# Predicciones
log_pop_seq <- seq(6, 13, length.out = 30)
# Para contacto alto y bajo
lambda_high <- sapply(log_pop_seq, function(lp) {
  exp(post$a + post$bp * lp + post$bc * 1)
})
lambda_low <- sapply(log_pop_seq, function(lp) {
  exp(post$a + post$bp * lp + post$bc * 0)
})
lambda_high_mean <- apply(lambda_high, 2, mean)
lambda_high_PI <- apply(lambda_high, 2, PI, prob = 0.89)
lambda_low_mean <- apply(lambda_low, 2, mean)
lambda_low_PI <- apply(lambda_low, 2, PI, prob = 0.89)
df_pred <- data.frame(
  log_pop = log_pop_seq,
  high_mean = lambda_high_mean,
  high_lower = lambda_high_PI[1, ],
  high_upper = lambda_high_PI[2, ],
  low_mean = lambda_low_mean,
  low_lower = lambda_low_PI[1, ],
  low_upper = lambda_low_PI[2, ]
)
# Gráfico
ggplot() +
  # Datos
  geom_point(data = d, aes(x = log_pop, y = total_tools, 
                          color = ifelse(contact_high == 1, "Alto", "Bajo")),
             size = 3, alpha = 0.7) +
  # Predicciones: contacto alto
  geom_ribbon(data = df_pred, aes(x = log_pop, ymin = high_lower, ymax = high_upper),
              fill = "darkorange", alpha = 0.2) +
  geom_line(data = df_pred, aes(x = log_pop, y = high_mean),
            color = "darkorange", size = 1.2) +
  # Predicciones: contacto bajo
  geom_ribbon(data = df_pred, aes(x = log_pop, ymin = low_lower, ymax = low_upper),
              fill = "steelblue", alpha = 0.2) +
  geom_line(data = df_pred, aes(x = log_pop, y = low_mean),
            color = "steelblue", size = 1.2) +
  labs(
    title = "Regresión de Poisson: Herramientas en Sociedades Oceánicas",
    subtitle = "Naranja: contacto alto | Azul: contacto bajo",
    x = "log(Población)",
    y = "Número total de herramientas",
    color = "Contacto"
  ) +
  theme_minimal() +
  scale_color_manual(values = c("Alto" = "darkorange", "Bajo" = "steelblue"))
```
**Salida esperada**: Gráfico de dispersión con curvas de predicción para contacto alto y bajo.

---

### Ejemplo 5.3: Modelo Ordinal con Datos de Dilemas del Tranvía (Capítulo 11)

**Paquetes**: `rethinking`, `ggplot2`, `dplyr`

**Datos**: `Trolley` (del paquete `rethinking`)

**Código**:

```r

library(rethinking)
library(ggplot2)
library(dplyr)
# Cargar datos
data(Trolley)
d <- Trolley
# Modelo ordinal con predictores
m <- map(
  alist(
    response ~ dordlogit(phi, c(a1, a2, a3, a4, a5, a6)),
    phi <- bA * action + bI * intention + bC * contact,
    c(bA, bI, bC) ~ dnorm(0, 10),
    c(a1, a2, a3, a4, a5, a6) ~ dnorm(0, 10)
  ),
  data = d,
  start = list(a1 = -1.9, a2 = -1.2, a3 = -0.7, a4 = 0.2, a5 = 0.9, a6 = 1.8)
)
# Extraer muestras
post <- extract.samples(m)
# Predicciones para diferentes combinaciones de predictores
# Crear grid de combinaciones
grid <- expand.grid(
  action = c(0, 1),
  intention = c(0, 1),
  contact = c(0, 1)
)
# Calcular probabilidades para cada combinación
pred_prob <- lapply(1:nrow(grid), function(i) {
  phi <- post$bA * grid$action[i] + post$bI * grid$intention[i] + post$bC * grid$contact[i]
  probs <- sapply(1:6, function(k) {
    ak <- as.numeric(post[paste0("a", k)])
    dordlogit(1:7, phi = phi, a = ak)
  })
  # Promediar sobre muestras
  apply(probs, 1, mean)
})
# Crear data frame para visualización
df_probs <- do.call(rbind, pred_prob)
colnames(df_probs) <- 1:7
df_probs <- cbind(grid, df_probs)
# Reorganizar para ggplot
df_long <- df_probs %>%
  pivot_longer(cols = `1`:`7`, names_to = "respuesta", values_to = "probabilidad")
# Gráfico para una combinación específica (ej. action=1, contact=0)
df_subset <- df_long %>% filter(action == 1, contact == 0)
ggplot(df_subset, aes(x = factor(intention), y = probabilidad, fill = respuesta)) +
  geom_col(position = "dodge") +
  labs(
    title = "Distribución de Respuestas según Intención",
    subtitle = "Para acción=1, contacto=0",
    x = "Intención",
    y = "Probabilidad",
    fill = "Respuesta"
  ) +
  theme_minimal() +
  scale_fill_brewer(palette = "Blues")
```
**Salida esperada**: Gráfico de barras apiladas mostrando la distribución de respuestas para diferentes niveles de intención.

---

## Módulo 6: Modelos Multinivel (Capítulos 12-13)

### Ejemplo 6.1: Interceptos Variables con Renacuajos (Capítulo 12)

**Paquetes**: `rethinking`, `ggplot2`, `dplyr`

**Datos**: `reedfrogs` (del paquete `rethinking`)

**Código**:

```r

library(rethinking)
library(ggplot2)
library(dplyr)
# Cargar datos
data(reedfrogs)
d <- reedfrogs
d$tank <- 1:nrow(d)
# Modelo con interceptos variables
m <- map2stan(
  alist(
    surv ~ dbinom(density, p),
    logit(p) <- a_tank[tank],
    a_tank[tank] ~ dnorm(a, sigma),
    a ~ dnorm(0, 1),
    sigma ~ dcauchy(0, 1)
  ),
  data = d,
  chains = 2, iter = 2000
)
# Extraer muestras
post <- extract.samples(m)
# Calcular probabilidades de supervivencia para cada tanque
a_tank_median <- apply(post$a_tank, 2, median)
p_tank <- logistic(a_tank_median)
# Crear data frame
df_tanks <- data.frame(
  tank = 1:48,
  p_estimado = p_tank,
  p_observado = d$propsurv,
  density = d$density
)
# Gráfico
ggplot(df_tanks, aes(x = tank)) +
  # Puntos observados
  geom_point(aes(y = p_observado), color = "darkorange", size = 3, alpha = 0.7) +
  # Puntos estimados
  geom_point(aes(y = p_estimado), color = "steelblue", size = 3) +
  # Línea horizontal: media global
  geom_hline(yintercept = logistic(median(post$a)), linetype = "dashed") +
  # Separadores por densidad
  geom_vline(xintercept = 16.5, linetype = "dotted") +
  geom_vline(xintercept = 32.5, linetype = "dotted") +
  annotate("text", x = 8, y = 0.05, label = "10 renacuajos") +
  annotate("text", x = 24.5, y = 0.05, label = "25 renacuajos") +
  annotate("text", x = 40, y = 0.05, label = "35 renacuajos") +
  labs(
    title = "Interceptos Variables: Supervivencia de Renacuajos",
    subtitle = "Naranja: observado | Azul: estimado (pooling parcial)",
    x = "Tanque",
    y = "Proporción de supervivencia"
  ) +
  theme_minimal()
```
**Salida esperada**: Gráfico de puntos mostrando la contracción (shrinkage) de las estimaciones hacia la media global.

---

### Ejemplo 6.2: Pendientes Variables con Datos de Cafeterías (Capítulo 13)

**Paquetes**: `rethinking`, `ggplot2`, `dplyr`, `MASS`

**Datos**: Simulados

**Código**:

```r

library(rethinking)
library(ggplot2)
library(dplyr)
library(MASS)
# Simular datos de cafeterías
set.seed(123)
N_cafes <- 20
a <- 3.5
b <- -1
sigma_a <- 1
sigma_b <- 0.5
rho <- -0.7
# Matriz de covarianza
Mu <- c(a, b)
Sigma <- matrix(c(sigma_a^2, sigma_a * sigma_b * rho,
                  sigma_a * sigma_b * rho, sigma_b^2), ncol = 2)
# Simular efectos
vary_effects <- mvrnorm(N_cafes, Mu, Sigma)
a_cafe <- vary_effects[, 1]
b_cafe <- vary_effects[, 2]
# Simular observaciones
N_visits <- 10
cafe_id <- rep(1:N_cafes, each = N_visits)
afternoon <- rep(0:1, N_visits * N_cafes / 2)
mu <- a_cafe[cafe_id] + b_cafe[cafe_id] * afternoon
wait <- rnorm(N_visits * N_cafes, mu, 0.5)
d <- data.frame(cafe = cafe_id, afternoon = afternoon, wait = wait)
# Modelo con pendientes variables
m <- map2stan(
  alist(
    wait ~ dnorm(mu, sigma),
    mu <- a_cafe[cafe] + b_cafe[cafe] * afternoon,
    c(a_cafe, b_cafe)[cafe] ~ dmvnorm2(c(a, b), sigma_cafe, Rho),
    a ~ dnorm(0, 10),
    b ~ dnorm(0, 10),
    sigma_cafe ~ dcauchy(0, 2),
    sigma ~ dcauchy(0, 2),
    Rho ~ dlkjcorr(2)
  ),
  data = d,
  chains = 2, iter = 2000
)
# Extraer muestras
post <- extract.samples(m)
# Calcular medias posteriores
a_post <- apply(post$a_cafe, 2, mean)
b_post <- apply(post$b_cafe, 2, mean)
# Estimaciones sin pooling
a_raw <- sapply(1:N_cafes, function(i) mean(wait[cafe_id == i & afternoon == 0]))
b_raw <- sapply(1:N_cafes, function(i) {
  mean(wait[cafe_id == i & afternoon == 1]) - mean(wait[cafe_id == i & afternoon == 0])
})
df_effects <- data.frame(
  cafe = 1:N_cafes,
  a_raw = a_raw,
  b_raw = b_raw,
  a_post = a_post,
  b_post = b_post
)
# Gráfico de contracción
ggplot(df_effects, aes(x = a_raw, y = b_raw)) +
  # Estimaciones sin pooling
  geom_point(aes(color = "Sin pooling"), size = 3, alpha = 0.7) +
  # Estimaciones con pooling
  geom_point(aes(x = a_post, y = b_post, color = "Con pooling"), size = 3) +
  # Líneas de contracción
  geom_segment(aes(xend = a_post, yend = b_post), alpha = 0.3) +
  # Media poblacional
  geom_point(aes(x = mean(post$a), y = mean(post$b)), 
             color = "red", size = 4, shape = 8) +
  labs(
    title = "Contracción en Dos Dimensiones",
    subtitle = "Las estimaciones con pooling se contraen hacia la media poblacional",
    x = "Intercepto (tiempo de espera matutino)",
    y = "Pendiente (diferencia tarde-mañana)",
    color = "Tipo de estimación"
  ) +
  theme_minimal() +
  scale_color_manual(values = c("Sin pooling" = "darkorange", "Con pooling" = "steelblue"))
```
**Salida esperada**: Gráfico de dispersión mostrando la contracción de las estimaciones de intercepto y pendiente hacia la media poblacional.

---

### Ejemplo 6.3: Proceso Gaussiano con Datos Oceánicos (Capítulo 13)

**Paquetes**: `rethinking`, `ggplot2`, `dplyr`

**Datos**: `Kline2`, `islandsDistMatrix` (del paquete `rethinking`)

**Código**:

```r

library(rethinking)
library(ggplot2)
library(dplyr)
# Cargar datos
data(Kline2)
data(islandsDistMatrix)
d <- Kline2
d$society <- 1:10
d$logpop <- log(d$population)
# Modelo con proceso Gaussiano
m <- map2stan(
  alist(
    total_tools ~ dpois(lambda),
    log(lambda) <- a + g[society] + bp * logpop,
    g[society] ~ GPL2(Dmat, etasq, rhosq, 0.01),
    a ~ dnorm(0, 10),
    bp ~ dnorm(0, 1),
    etasq ~ dcauchy(0, 1),
    rhosq ~ dcauchy(0, 1)
  ),
  data = list(
    total_tools = d$total_tools,
    logpop = d$logpop,
    society = d$society,
    Dmat = islandsDistMatrix
  ),
  chains = 2, iter = 2000
)
# Extraer muestras
post <- extract.samples(m)
# Visualizar función de covarianza
etasq_med <- median(post$etasq)
rhosq_med <- median(post$rhosq)
curve(etasq_med * exp(-rhosq_med * x^2), from = 0, to = 10,
      xlab = "Distancia (miles de km)", ylab = "Covarianza",
      main = "Función de Covarianza Espacial",
      ylim = c(0, 1), lwd = 2, col = "steelblue")
# Añadir curvas de la posterior
for (i in 1:100) {
  curve(post$etasq[i] * exp(-post$rhosq[i] * x^2),
        add = TRUE, col = rgb(0, 0, 1, 0.1))
}
```
**Salida esperada**: Gráfico de la función de covarianza espacial con incertidumbre.

---

## Módulo 7: Datos Faltantes y Error de Medición (Capítulo 14)

### Ejemplo 7.1: Error de Medición en la Variable Respuesta (Capítulo 14)

**Paquetes**: `rethinking`, `ggplot2`, `dplyr`

**Datos**: `WaffleDivorce` (del paquete `rethinking`)

**Código**:

```r

library(rethinking)
library(ggplot2)
library(dplyr)
# Cargar datos
data(WaffleDivorce)
d <- WaffleDivorce
# Modelo con error de medición en Divorce
dlist <- list(
  div_obs = d$Divorce,
  div_sd = d$Divorce.SE,
  R = d$Marriage,
  A = d$MedianAgeMarriage
)
m <- map2stan(
  alist(
    div_est ~ dnorm(mu, sigma),
    mu <- a + bA * A + bR * R,
    div_obs ~ dnorm(div_est, div_sd),
    a ~ dnorm(0, 10),
    bA ~ dnorm(0, 10),
    bR ~ dnorm(0, 10),
    sigma ~ dcauchy(0, 2.5)
  ),
  data = dlist,
  start = list(div_est = dlist$div_obs),
  chains = 2, iter = 2000
)
# Extraer muestras
post <- extract.samples(m)
# Comparar estimaciones con y sin error
df_compare <- data.frame(
  state = d$Loc,
  div_obs = d$Divorce,
  div_est = apply(post$div_est, 2, mean),
  div_sd = d$Divorce.SE
)
# Gráfico: contracción
ggplot(df_compare, aes(x = div_sd, y = div_est - div_obs)) +
  geom_point(size = 3, alpha = 0.7, color = "steelblue") +
  geom_hline(yintercept = 0, linetype = "dashed") +
  labs(
    title = "Contracción por Error de Medición",
    subtitle = "Estados con mayor error de medición son más contraídos",
    x = "Error estándar de Divorce",
    y = "div_est - div_obs"
  ) +
  theme_minimal()
```
**Salida esperada**: Gráfico de dispersión mostrando cómo los estados con mayor error de medición tienen estimaciones más contraídas.

## Módulo 8: Reflexiones Finales (Capítulo 15)

Aunque el capítulo 15 es más filosófico, se puede incluir un ejemplo de simulación para ilustrar el problema de los falsos positivos en la ciencia.

### Ejemplo 8.1: Simulación de Falsos Positivos en Pruebas de Hipótesis

**Paquetes**: `rethinking`, `ggplot2`, `dplyr`  
**Datos**: Simulados  
**Descripción**: Simula un escenario donde se realizan muchas pruebas de hipótesis nulas y se calcula la tasa de falsos descubrimientos.

**Código**:


```r

library(rethinking)
library(ggplot2)
library(dplyr)
set.seed(123)
N_tests <- 1000
alpha <- 0.05
# Supongamos que el 10% de las hipótesis son verdaderas
prop_true <- 0.1
true_effects <- rbinom(N_tests, 1, prop_true)
# Para las verdaderas, el poder es 0.8; para las falsas, tasa de error = alpha
p_values <- ifelse(true_effects == 1, runif(N_tests, 0, 0.2), runif(N_tests, 0, 1))
significant <- p_values < alpha
# Calcular FDR
fdr <- sum(significant & !true_effects) / sum(significant)
cat("Tasa de Falsos Descubrimientos (FDR):", fdr, "\n")
# Visualizar
df <- data.frame(verdadero = factor(true_effects, labels = c("Falso", "Verdadero")),
                 significativo = factor(significant, labels = c("No", "Sí")))
ggplot(df, aes(x = verdadero, fill = significativo)) +
  geom_bar(position = "fill") +
  labs(
    title = "Resultados de Pruebas de Hipótesis",
    subtitle = paste("FDR =", round(fdr, 3)),
    x = "Hipótesis verdadera", y = "Proporción",
    fill = "Significativo"
  ) +
  theme_minimal()
```
---

## Resumen de Paquetes Utilizados

|Paquete|Propósito|
|---|---|
|`rethinking`|Modelado bayesiano (map, map2stan), datos de ejemplo|
|`ggplot2`|Visualización de datos|
|`dplyr`|Manipulación de datos|
|`tidyr`|Reorganización de datos|
|`patchwork`|Combinación de gráficos|
|`GGally`|Matrices de gráficos|
|`MASS`|Simulación de datos multivariados|

---

## Notas sobre WebR

Para que estos ejemplos funcionen en WebR:

1. **Instalación de paquetes**: WebR permite instalar paquetes desde CRAN, pero `rethinking` depende de `rstan` que requiere compilación. Se recomienda probar con `brms` como alternativa o utilizar una versión precompilada de `rethinking` para WebAssembly.
    
2. **Gráficos**: WebR soporta dispositivos gráficos como `png()`. La salida se captura en base64 y se muestra en el navegador.
    
3. **Rendimiento**: Los modelos con MCMC (`map2stan`) pueden ser computacionalmente intensivos. Se recomienda reducir el número de iteraciones en el entorno web.
    
4. **Datos**: Todos los conjuntos de datos utilizados están disponibles en el paquete `rethinking` o se generan mediante simulación.