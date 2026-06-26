# Síntesis Detallada del Contenido de _Statistical Rethinking_

## Orden Didáctico para la Enseñanza de la Estadística Bayesiana

---

## I. Fundamentos Filosóficos y Conceptuales

### 1. Introducción a la Inferencia Estadística y el Enfoque Bayesiano

**El Golem de la Estadística**: La estadística como una rama de la ingeniería, no de las matemáticas puras. Los modelos estadísticos son "golems": poderosos pero sin sabiduría propia; su utilidad depende de cómo los construimos y los interpretamos. La analogía con el golem de Praga subraya la necesidad de entender la mecánica interna de los modelos, no solo sus resultados.

**Rethinking estadístico**: Crítica a la filosofía popular de la falsación (Popperismo de andar por casa). Dos razones por las que la falsación deductiva es imposible en la práctica científica:

1. Las hipótesis no son modelos: una misma hipótesis puede corresponder a múltiples modelos, y un mismo modelo puede corresponder a múltiples hipótesis.
    
2. La medición es problemática: los errores de observación y la naturaleza continua de los fenómenos impiden la falsación lógica.
    

**Tres herramientas de la ingeniería de golems**:

- **Inferencia bayesiana**: utiliza la probabilidad para cuantificar la plausibilidad de posibilidades teóricas (parámetros), no solo frecuencias de eventos.
    
- **Modelos multinivel**: permiten que los parámetros tengan su propia estructura de incertidumbre ("tortugas hasta el fondo").
    
- **Comparación de modelos mediante criterios de información**: estiman la precisión predictiva futura, no solo el ajuste a los datos.
    

**El problema de las pruebas de hipótesis nulas**: Falsación consensuada, no lógica. La ciencia avanza por consenso comunitario, no por pruebas de significación.

---

### 2. Mundos Pequeños y Mundos Grandes

**El jardín de los caminos que bifurcan**: La inferencia bayesiana como conteo de caminos lógicamente posibles. Cada observación elimina algunos caminos, y la plausibilidad de una conjetura es proporcional al número de caminos que la hacen consistente con los datos.

**El Teorema de Bayes**: derivación como conteo de caminos. La probabilidad posterior es el producto de la verosimilitud y la prior, normalizado por la verosimilitud promedio (evidencia).

**Componentes de un modelo bayesiano**:

- **Likelihood (verosimilitud)**: especifica la probabilidad de los datos dado un valor de los parámetros.
    
- **Parámetros**: cantidades desconocidas que queremos estimar; pueden ser continuos o discretos.
    
- **Prior**: distribuciones de plausibilidad inicial para los parámetros. Los priors débiles o regularizadores son preferibles a los planos.
    

**Actualización bayesiana**: proceso iterativo de aprendizaje; la posterior de un paso es la prior del siguiente.

**Evaluación del modelo**: los modelos nunca son verdaderos; lo que importa es su adecuación para un propósito. La comprobación de modelos (model checking) es subjetiva y creativa.

**Técnicas de aproximación de la posterior**:

- **Aproximación por cuadrícula**: útil para pocos parámetros; escala pobremente.
    
- **Aproximación cuadrática (MAP)**: asume que la posterior es aproximadamente normal (válida con muchos datos).
    
- **MCMC**: muestreo de la posterior sin asumir una forma paramétrica; fundamental para modelos complejos.
    

---

### 3. Muestreo de la Posterior

**Por qué muestrear**: la mayoría de los modelos no tienen soluciones analíticas; el muestreo convierte un problema de cálculo en un problema de resumen de datos.

**Cómo usar las muestras**:

- **Intervalos de probabilidad**: intervalos de crédito (percentiles) y HPDI (highest posterior density interval). El HPDI es más preciso para distribuciones asimétricas.
    
- **Estimaciones puntuales**: la moda (MAP), la mediana y la media corresponden a diferentes funciones de pérdida. Sin una función de pérdida, no hay un estimador puntual único.
    
- **Simulaciones predictivas**: generar datos ficticios (dummy data) a partir de la posterior para comprobar la adecuación del modelo (posterior predictive checks). Esto permite detectar aspectos del dato no capturados por el modelo.
    

**Cuidado con la sobreconfianza**: los intervalos de confianza no contienen el valor verdadero con la probabilidad indicada en el mundo real; son constructos del modelo.

---

## II. Modelos Lineales y Regresión

### 4. Modelos Lineales (Gaussianos)

**Justificación de la normalidad**:

- **Ontológica**: la suma de muchas fluctuaciones pequeñas converge a una normal (teorema central del límite).
    
- **Epistemológica**: la normal es la distribución de máxima entropía para una variable continua con media y varianza finitas; representa el estado de ignorancia más conservador.
    

**Modelo gaussiano de altura**: ejemplo con datos !Kung. Se modela la altura como normal con media `µ` y desviación `σ`. Se utilizan priors débiles pero informativos (media 178 cm, sigma 20) para reflejar conocimiento previo sobre alturas humanas.

**Inclusión de un predictor**: la media `µ` se convierte en una función lineal del predictor (peso). El modelo lineal: `µ = α + βx`. Los parámetros `α` (intercepto) y `β` (pendiente) son los objetivos de la inferencia. Interpretación: `β` es el cambio esperado en la respuesta por unidad de cambio en el predictor.

**Centrado de predictores**: restar la media para facilitar la interpretación del intercepto y mejorar la convergencia numérica.

**Visualización de la incertidumbre**:

- Muestras de líneas de regresión a partir de la posterior.
    
- Intervalos de confianza para la media (`µ`) y para las predicciones individuales (incorporando `σ`).
    
- Distinción entre incertidumbre sobre los parámetros e incertidumbre de muestreo.
    

**Regresión polinomial**: ajustar curvas no lineales añadiendo potencias del predictor. Advertencia: los polinomios son difíciles de interpretar y pueden sobreajustar; deben usarse con precaución.

---

### 5. Modelos Lineales Multivariados

**Propósitos de la regresión múltiple**:

1. Control estadístico de variables de confusión.
    
2. Modelado de causalidad múltiple.
    
3. Interacciones entre predictores.
    

**El problema de la asociación espuria**: ejemplo del divorcio y los Waffle Houses. La correlación espuria desaparece al incluir una variable de confusión (edad al matrimonio).

**Método de los residuales del predictor**: para visualizar el efecto de un predictor controlando por otros, se calculan los residuales de la regresión del predictor sobre los demás predictores y se grafican contra la respuesta.

**Gráficos contrafactuales**: predicciones del modelo para combinaciones de predictores que pueden no existir en los datos, manteniendo constantes los demás predictores. Ayudan a entender el efecto aislado de cada predictor.

**Enmascaramiento (masking)**: cuando dos predictores están correlacionados y tienen efectos opuestos sobre la respuesta, el efecto de cada uno puede quedar oculto en análisis bivariados. La regresión múltiple los desenmascara (ejemplo: leche de primates y neocórtex vs. masa corporal).

**Colinealidad**: cuando dos predictores están altamente correlacionados, los parámetros individuales se vuelven inestables (varianzas grandes y correlaciones negativas entre los coeficientes). La solución es eliminar uno de los predictores o usar priors informativos. No es un problema para la predicción, pero sí para la interpretación causal.

**Sesgo post-tratamiento**: incluir variables que son consecuencia del tratamiento puede enmascarar el efecto causal del tratamiento. Ejemplo: controlar por la presencia de hongos al evaluar un tratamiento antifúngico.

**Variables categóricas**:

- Variables dummy: para categorías binarias (ej. sexo).
    
- Para más de dos categorías, se necesitan `k-1` dummies o se puede usar un vector de interceptos con índices.
    
- Interpretación: el intercepto corresponde a la categoría de referencia; los coeficientes de las dummies son diferencias respecto a esa categoría.
    

**Mínimos cuadrados ordinarios (OLS)**: relación con el MAP bayesiano cuando se usan priors planos. La función `lm()` en R.

---

## III. Selección de Modelos y Regularización

### 6. Sobreajuste, Regularización y Criterios de Información

**El problema de los parámetros**: añadir parámetros siempre mejora el ajuste en muestra, pero puede empeorar la predicción fuera de muestra (sobreajuste). El sobreajuste es una forma de "aprender demasiado" de la muestra, capturando ruido en lugar de señal.

**La navaja de Ockham vs. la brújula de Ulises**: no se trata de elegir el modelo más simple, sino de navegar entre el sobreajuste (Escila) y el subajuste (Caribdis). El subajuste ocurre cuando el modelo es demasiado simple para capturar patrones regulares.

**Teoría de la información y entropía**:

- La entropía de Shannon mide la incertidumbre de una distribución de probabilidad. Es la única medida que satisface tres criterios: continuidad, aumento con el número de eventos, y aditividad.
    
- La divergencia de Kullback-Leibler (KL) mide la distancia entre una distribución objetivo y una aproximación. Minimizar la divergencia KL es equivalente a maximizar la verosimilitud logarítmica esperada.
    
- La **desviación (deviance)** es una aproximación de la divergencia KL: `D = -2 * log(verosimilitud)`. La desviación en muestra siempre mejora con más parámetros; la desviación fuera de muestra es lo que interesa.
    

**Criterios de información**:

- **AIC**: `D_train + 2p` (p = número de parámetros). Asume priors planos y posterior aproximadamente normal.
    
- **DIC**: usa la desviación media de la posterior y el número efectivo de parámetros `pD`. Más general que AIC, pero aún asume normalidad.
    
- **WAIC**: criterio de información ampliamente aplicable. Es punto a punto y no asume forma de la posterior. Calcula `lppd` (logaritmo de la verosimilitud predictiva puntual) y `pWAIC` (suma de varianzas de las verosimilitudes logarítmicas). Es el criterio más recomendado.
    

**Pesos de Akaike**: transformación de los valores de WAIC (o AIC) a probabilidades relativas de que cada modelo sea el mejor en predicción futura. Se usan para promediar modelos.

**Regularización**: el uso de priors regularizadores (ej. Normal(0,1) para coeficientes) reduce el sobreajuste al encoger las estimaciones hacia cero. Esto es análogo a la regresión ridge. Cuanto más fuerte es el prior, mayor es la contracción.

**Selección vs. promedio de modelos**: en lugar de elegir un solo modelo, es mejor promediar las predicciones de varios modelos ponderados por sus pesos AIC/WAIC. Esto captura la incertidumbre sobre la estructura del modelo.

---

### 7. Interacciones

**El concepto de interacción**: el efecto de un predictor sobre la respuesta depende del valor de otro predictor. La interacción lineal se modela añadiendo el producto de los predictores: `µ = α + β1x1 + β2x2 + β3x1x2`.

**Interacción categórica-continua**: ejemplo de rugosidad del terreno y PIB en África. El efecto de la rugosidad es positivo en África y negativo fuera de ella; esto se captura con una interacción entre rugosidad y la variable dummy de África.

**Simetría de la interacción lineal**: la interacción es simétrica; no hay diferencia lógica entre preguntar "cómo depende el efecto de x de z" y "cómo depende el efecto de z de x". La interpretación causal depende del contexto.

**Interacción continua-continua**: ejemplo de tulipanes, agua y sombra. La interacción entre dos variables continuas se visualiza mediante gráficos de triptiquito (triptych plots): se muestra la relación entre la respuesta y uno de los predictores para diferentes valores del otro predictor.

**Centrado de predictores**: en modelos con interacciones, centrar los predictores facilita la interpretación de los coeficientes principales (ahora representan efectos en el promedio de los otros predictores) y mejora la convergencia.

**Gráficos de predicciones**: son esenciales para interpretar interacciones; las tablas de coeficientes son engañosas porque los efectos principales cambian de significado al añadir la interacción.

**Interacciones de orden superior**: se pueden incluir interacciones triples (ej. `x1*x2*x3`), pero son difíciles de interpretar y aumentan el riesgo de sobreajuste.

---

## IV. Modelos Lineales Generalizados (GLM)

### 8. Fundamentos de los GLM

**Principio de máxima entropía**: la distribución de máxima entropía es la más conservadora consistente con las restricciones conocidas (dominio, media, varianza, etc.). Esto justifica la elección de distribuciones para la respuesta.

**Familia exponencial de distribuciones**: incluye normal, binomial, Poisson, gamma, exponencial, etc. Todas son distribuciones de máxima entropía bajo ciertas restricciones.

**Función de enlace**: transforma la combinación lineal de predictores al espacio de los parámetros de la distribución de la respuesta.

- **Enlace logit**: para probabilidades (binomial), mapea de `(-∞, ∞)` a `(0,1)`.
    
- **Enlace log**: para parámetros positivos (Poisson, gamma), mapea de `(-∞, ∞)` a `(0,∞)`.
    

**Modelo lineal generalizado**: `y_i ~ Distribución(θ_i)`, `g(θ_i) = α + βx_i`, donde `g` es la función de enlace. Los parámetros se interpretan en la escala del enlace, no en la de la respuesta. Por tanto, los coeficientes no tienen un efecto constante sobre la respuesta; el efecto depende del valor de los predictores.

**Cuidado con la "Histomancia"**: no se debe elegir la distribución de la respuesta mirando el histograma de los datos sin condicionar, porque la distribución de los residuos (condicionada a los predictores) es lo que importa.

---

### 9. Modelos para Conteos: Binomial y Poisson

**Regresión binomial (logística)**:

- **Datos binarios (0/1)**: respuesta Bernoulli, enlace logit. Ejemplo: elección de palanca en chimpancés.
    
- **Datos agregados**: conteos de éxitos sobre ensayos, enlace logit. Ejemplo: admisiones universitarias.
    
- **Interpretación**: los coeficientes son cambios en el log-odds. El efecto en probabilidad no es constante; depende del punto de partida.
    
- **Paradoja de Simpson**: ejemplo de las admisiones de Berkeley. El efecto aparente del sexo se revierte al controlar por departamento.
    

**Regresión de Poisson**:

- **Datos de conteo sin máximo conocido**. Enlace log.
    
- **Offset**: cuando las exposiciones varían (ej. diferentes tiempos de observación), se incluye `log(exposición)` como offset en el modelo lineal para ajustar la tasa por unidad de exposición.
    
- **Ejemplo**: complejidad de herramientas en sociedades oceánicas. El logaritmo de la población y el contacto predicen el número de herramientas.
    

**Otros modelos de conteo**:

- **Multinomial**: para más de dos categorías no ordenadas. Se puede modelar con enlace softmax o transformando a Poisson (multinomial-Poisson).
    
- **Geométrica**: para el número de intentos hasta un éxito (enlace logit).
    
- **Beta-binomial y gamma-Poisson (negativa-binomial)**: para datos sobredispersos (varianza mayor que la esperada). Son modelos mixtos que introducen heterogeneidad no observada.
    

**Sobredispersión**: ocurre cuando la varianza observada excede la esperada bajo el modelo (ej. binomial o Poisson). Ignorarla produce intervalos de confianza demasiado estrechos. Se puede modelar con distribuciones mixtas (beta-binomial, gamma-Poisson) o con efectos aleatorios (modelos multinivel).

---

### 10. Modelos para Variables Ordinales y Mixturas

**Regresión logística ordinal (cumulativa)**:

- Para respuestas categóricas con orden (ej. escala Likert de 1 a 7).
    
- Se utiliza un enlace logit cumulativo: `logit(P(y ≤ k)) = α_k - φ`, donde `φ` es el predictor lineal. Los `α_k` son umbrales (interceptos) que aumentan con `k`. Se necesitan `K-1` umbrales para `K` categorías.
    
- Interpretación: un aumento en `φ` (debido a un predictor positivo) desplaza la masa de probabilidad hacia valores mayores de `y`.
    
- Ejemplo: juicios morales en dilemas del tranvía. Los principios de acción, intención y contacto predicen la permisibilidad moral.
    

**Modelos de inflación de ceros (zero-inflated)**:

- Cuando el cero puede ocurrir por dos procesos distintos (ej. ausencia de producción por inactividad vs. producción cero por azar). La respuesta es una mezcla de una masa en cero y una distribución de conteo (Poisson, binomial).
    
- Se modelan dos procesos: la probabilidad de estar en el estado "cero estructural" (con enlace logit) y la media del conteo condicionado a no estar en ese estado (con enlace log).
    
- Ejemplo: los monjes que beben vs. los que trabajan; el número de manuscritos completados.
    

**Modelos de sobredispersión mediante mezclas**:

- **Beta-binomial**: la probabilidad de éxito varía entre unidades (distribuida como beta).
    
- **Gamma-Poisson (negativa-binomial)**: la tasa del Poisson varía entre unidades (distribuida como gamma).
    
- Estos modelos incorporan heterogeneidad no observada y se pueden ver como casos particulares de modelos multinivel.
    

**Uso de criterios de información en GLM**: solo se pueden comparar modelos con la misma función de verosimilitud (ej. todos binomiales) usando WAIC, porque las constantes de normalización difieren entre familias.

---

## V. Modelos Multinivel (Efectos Aleatorios)

### 11. Fundamentos de los Modelos Multinivel

**Motivación**: los datos suelen estar agrupados (individuos, sitios, años). Ignorar la agrupación (pooling completo) o estimar cada grupo por separado (no pooling) son extremos; el modelo multinivel hace un **pooling parcial** (shrinkage adaptativo).

**Interceptos variables**: cada grupo tiene su propio intercepto, pero estos interceptos se distribuyen según una normal con media y desviación estimadas a partir de los datos. Esto permite compartir información entre grupos: los grupos con pocos datos se encogen hacia la media global.

**Ventajas**:

- Mejora las estimaciones para grupos con pocos datos.
    
- Proporciona una estimación de la variabilidad entre grupos.
    
- Evita el sesgo por desequilibrio en el muestreo.
    
- Es una forma de regularización adaptativa.
    

**Ejemplo**: supervivencia de renacuajos en tanques. Cada tanque es un grupo; el modelo estima un intercepto por tanque con distribución normal común. El parámetro `σ` mide la variación entre tanques.

**Efectos variables (interceptos y pendientes)**: se puede permitir que tanto el intercepto como la pendiente varíen entre grupos. La distribución conjunta de interceptos y pendientes se modela como una normal multivariante con una matriz de covarianza `S`. Esto permite que los interceptos y pendientes estén correlacionados (ej. los grupos con mayor intercepto pueden tener pendientes menores).

**Modelos multinivel con múltiples factores de agrupación**: los datos pueden estar cruzados (cross-classified), ej. chimpancés y bloques experimentales. Se añaden efectos aleatorios para cada factor.

**Parametrización centrada vs. no centrada**:

- **Centrada**: los efectos aleatorios se definen como desviaciones de una media, con distribución `N(0, σ)`.
    
- **No centrada**: se usan variables latentes `z ~ N(0,1)` y se construyen los efectos como `μ + z*σ`. Mejora la eficiencia del muestreo MCMC cuando hay pocos datos por grupo o correlaciones fuertes.
    

**Procesos Gaussianos (GP)**: generalización de los efectos aleatorios a espacios continuos (ej. distancia geográfica, tiempo). La covarianza entre observaciones se modela como función de la distancia (ej. `K(i,j) = η² exp(-ρ² d²)`). Permite que observaciones cercanas en el espacio continuo compartan información. Se usa en regresión filogenética, series temporales, y modelos espaciales.

---

### 12. Inferencia y Comparación en Modelos Multinivel

**Predicciones posteriores**:

- **Para grupos observados**: se usan los efectos aleatorios estimados.
    
- **Para nuevos grupos**: se simulan nuevos efectos a partir de la distribución poblacional (media y desviación). Esto propaga la incertidumbre sobre la variabilidad entre grupos.
    
- **Promedio marginal sobre grupos**: para visualizar el efecto promedio de los predictores, se integran los efectos aleatorios.
    

**Criterios de información en modelos multinivel**: WAIC y DIC son aplicables, pero el número efectivo de parámetros (`pWAIC`) es menor que el número total de parámetros debido a la regularización. La comparación de modelos con diferentes estructuras de efectos aleatorios es válida con WAIC.

**Diagnóstico de convergencia**: en MCMC, se usan `Rhat` (<1.01) y `n_eff` (número efectivo de muestras) para evaluar la calidad del muestreo.

**Efectos de la regularización adaptativa**: los modelos multinivel evitan el sobreajuste al encoger los efectos hacia la media poblacional. La cantidad de encogimiento está determinada por la desviación estimada entre grupos (`σ`): si `σ` es pequeña, el encogimiento es fuerte; si es grande, es débil.

**Procesos Gaussianos y covarianza**: la elección de la función de covarianza (`η²`, `ρ²`) afecta la suavidad y el alcance de la correlación espacial. Se pueden usar priors para estos hiperparámetros.

---

## VI. Temas Avanzados

### 13. Error de Medición y Datos Faltantes

**Error de medición en la respuesta**: si la variable respuesta tiene error conocido (ej. desviación estándar de la estimación), se puede modelar como: `y_obs_i ~ Normal(y_true_i, sd_i)`, donde `y_true_i` es un parámetro latente. Esto encoge las estimaciones de `y_true` hacia la línea de regresión, especialmente cuando el error es grande. El modelo propaga la incertidumbre a los coeficientes de regresión.

**Error de medición en predictores**: similar: `x_obs_i ~ Normal(x_true_i, sd_i)`. Esto reduce el sesgo de atenuación (atenúación) y mejora las estimaciones.

**Imputación de datos faltantes (MCAR)**: cuando los valores faltantes son completamente aleatorios, se puede modelar la variable con valores faltantes como una distribución (ej. `x_i ~ Normal(μ_x, σ_x)`) y estimar los valores faltantes como parámetros latentes. Esto utiliza toda la información de las otras variables para imputar los valores faltantes. La imputación se puede mejorar modelando la relación entre los predictores (ej. imputar neocórtex a partir de la masa corporal).

**Datos faltantes no aleatorios (MNAR)**: se requiere un modelo explícito del mecanismo de falta (ej. probabilidad de falta dependiente del valor de la variable). Es más complejo y no se cubre en detalle.

**Consejo**: no se deben promediar datos antes del análisis; es mejor modelar la incertidumbre en los datos usando distribuciones para cada observación.

### 14. Modelos para Datos Espaciales y Temporales

**Procesos Gaussianos (GP)**: ya introducidos en el contexto de efectos aleatorios continuos. En el capítulo 13 se profundiza con ejemplos de datos oceánicos (herramientas y distancia entre islas). Se usa una matriz de distancias para modelar la covarianza espacial. El GP proporciona una estimación de la correlación entre observaciones en función de la distancia, y permite hacer predicciones en ubicaciones no observadas.

**Modelos con múltiples dimensiones de distancia**: se puede incluir más de un tipo de distancia (ej. distancia geográfica y distancia filogenética) con diferentes parámetros de escala.

**Implementación práctica**: en Stan, el GP se puede codificar directamente usando la matriz de covarianza `K`. El paquete `rethinking` proporciona la función `GPL2` para map2stan.

### 15. Reflexiones Finales (Capítulo 15)

**Horóscopos y estadística**: crítica a la práctica estadística que promete más de lo que puede ofrecer. La ciencia es un proceso poblacional de variación y retención selectiva. La mayoría de los hallazgos publicados pueden ser falsos, pero la ciencia progresa a largo plazo gracias a la corrección y la replicación.

**Factores que afectan la calidad de la ciencia**:

- Calidad de la teoría y las predicciones.
    
- Dinámica de la financiación.
    
- Calidad de la medición.
    
- Calidad del análisis de datos.
    
- Calidad de la revisión por pares.
    
- Sesgo de publicación.
    
- Revisión post-publicación.
    
- Replicación y meta-análisis.
    

**Recomendaciones para una ciencia abierta**:

- Pre-registro de diseños y análisis.
    
- Documentación completa (código, datos, scripts).
    
- Repositorios públicos (GitHub, etc.).
    
- Transparencia en los cambios de plan.
    

---

## VII. Apéndices Conceptuales

### A. Teoría de la Información y Máxima Entropía

- **Entropía**: medida de incertidumbre; única función que satisface continuidad, aditividad y aumento con el número de eventos.
    
- **Divergencia KL**: distancia entre dos distribuciones de probabilidad; no simétrica.
    
- **Máxima entropía**: elegir la distribución que maximiza la entropía sujeta a restricciones (media, varianza, dominio). Esto justifica el uso de distribuciones específicas en GLM.
    

### B. MCMC y Diagnóstico de Convergencia

- **Muestreo de Gibbs**: actualiza parámetros uno a uno condicionando a los demás.
    
- **Hamiltonian Monte Carlo (HMC)**: usa gradientes para explorar la posterior eficientemente; implementado en Stan.
    
- **Diagnósticos**: `Rhat` (razón de varianza entre cadenas y dentro de cadenas), `n_eff` (tamaño efectivo de muestra), trazas de las cadenas, y divergencias (indican problemas en la geometría de la posterior).
    

### C. Comparación de Modelos y Regularización

- **Sobreajuste**: capturar ruido en lugar de señal.
    
- **Regularización**: priors que encogen las estimaciones hacia valores centrales (ej. cero) para reducir la varianza a costa de un ligero sesgo.
    
- **Criterios de información**: estiman la desviación fuera de muestra; WAIC es el más recomendado para modelos bayesianos.