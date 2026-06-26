import fs from 'fs'
import path from 'path'
import type { Chapter, Section } from '@/types'

const CHAPTERS_JSON = path.join(
  process.cwd(),
  'lib',
  'content',
  'chapters.json'
)
const OUTPUT_BASE = path.join(process.cwd(), 'app', '[locale]')

const sectionDescriptionsEn: Record<string, string> = {
  '1.1':
    'Statistical models are powerful but mindless tools. They do exactly what they are told, but they have no wisdom about whether those instructions are sensible. This opening section introduces the golem analogy, explains why statistical procedures must be engineered with care, and argues that the goal of statistics is not merely to test hypotheses but to build and critique models that help us reason about the world.',
  '1.2':
    'A common misconception is that science proceeds by falsifying hypotheses. But a hypothesis is not a model, and a model is not a hypothesis. Falsifying a model is not the same as falsifying the idea behind it. This section argues for a more humble and nuanced approach to scientific inference, one that treats models as working tools rather than oracles.',
  '1.3':
    'Three core tools for building better statistical models: Bayesian inference for updating beliefs with data, multilevel models for handling structure and variation, and information criteria for comparing and averaging models. These tools are not mutually exclusive; they reinforce each other and form the foundation of the book.',
  '1.4':
    'A summary of Chapter 1, revisiting the golem analogy and the three tools of golem engineering: Bayesian inference, multilevel models, and model comparison.',
  '2.1':
    'Bayesian inference can be understood as counting paths through a garden of forking data. Each observation rules out some paths and leaves others open. The posterior probability of a hypothesis is proportional to the number of paths consistent with both the data and the prior assumptions.',
  '2.2':
    'A Bayesian model is built from three ingredients: a story about how the data arise, the parameters that appear in that story, and prior distributions that encode what we know before seeing the data. Using the globe-tossing example, this section shows how to combine these ingredients into a posterior distribution.',
  '2.3':
    'The three components of a Bayesian model are the likelihood, the parameters, and the prior. Each plays a distinct role. The likelihood tells us how likely the data are for different parameter values. The parameters are the unknown quantities we want to learn about. The prior encodes what we believe before seeing the data.',
  '2.4':
    'Once a model is specified, we need to compute the posterior. Three common strategies are grid approximation, which is exact but computationally expensive; quadratic approximation, which is fast and works well when the posterior is approximately normal; and Markov Chain Monte Carlo, which is flexible and scales to complex models.',
  '2.5':
    'A summary of Chapter 2, revisiting the distinction between small worlds (the models we build) and large worlds (the complex reality we hope to understand).',
  '2.6': 'Practice problems for Chapter 2.',
  '3.1':
    'Sampling from the posterior is one of the most useful techniques in Bayesian statistics. Once we have a sample of parameter values, we can approximate any posterior quantity by computing the corresponding function on the sample. This turns hard integrals into simple averages.',
  '3.2':
    'A posterior distribution contains more information than a single point estimate. We can summarize it using intervals, means, medians, and probabilities. This section shows how to use samples to compute credible intervals, posterior means, and other useful summaries.',
  '3.3':
    'Samples are also useful for making predictions. A posterior predictive distribution generates new data consistent with the posterior, allowing us to check the model and forecast future observations.',
  '3.4': 'A summary of Chapter 3 on sampling the imaginary.',
  '3.5': 'Practice problems for Chapter 3.',
  '4.1':
    'The Gaussian distribution is the natural reference distribution for quantities that are the sum of many small, independent contributions. This section explains why normal distributions appear so often and why they are a good starting point for many models.',
  '4.2':
    'A clear model notation separates the likelihood from the linear model. Writing the model as a list of distributional assumptions and deterministic equations makes it easier to communicate, critique, and extend.',
  '4.3':
    'A simple Gaussian model of height assumes that observed heights are normally distributed around a mean with a fixed standard deviation. Using the Howell data, this section shows how to fit such a model and interpret the posterior for the mean and standard deviation.',
  '4.4':
    'Adding a predictor to the mean turns a simple Gaussian model into a linear regression. The expected value of the outcome becomes a linear function of the predictor, while the observations scatter around this expectation with residual variation.',
  '4.5':
    'Linear relationships are not always enough. Polynomial regression adds powers of a predictor to the model, allowing the expected outcome to curve. This section discusses how to choose the degree of the polynomial and why too much flexibility leads to overfitting.',
  '4.6': 'A summary of Chapter 4 on linear models.',
  '4.7': 'Practice problems for Chapter 4.',
  '5.1':
    'A strong bivariate association can disappear or even reverse when we account for other variables. This is the problem of spurious association. Multiple regression helps us estimate the direct association between two variables while controlling for confounders.',
  '5.2':
    'Sometimes a real association is hidden because a confounding variable suppresses the relationship. Adding the right variable to the model can reveal an effect that was masked in the raw data.',
  '5.3':
    'Adding variables does not always improve a model. Multicollinearity makes it hard to estimate coefficients precisely, while post-treatment bias can arise when we control for variables that are consequences of the treatment.',
  '5.4':
    'Categorical predictors are common in statistical models. This section compares dummy variables and index variables, explaining why index variables are often more natural and easier to interpret in Bayesian models.',
  '5.5':
    'Ordinary least squares and the lm function provide a fast and widely used frequentist approach to linear regression. This section shows how the Bayesian analogue relates to OLS and when the two approaches agree.',
  '5.6': 'A summary of Chapter 5 on multivariate linear models.',
  '5.7': 'Practice problems for Chapter 5.',
  '6.1':
    'A model with more parameters fits the sample data better but may predict future data worse. Overfitting is the central problem of statistical modeling, and it arises because we optimize the model for the data we have rather than the data we will see.',
  '6.2':
    'Information theory provides the language for measuring model performance. The key quantity is the expected log-probability, which measures how surprised the model would be by new data. Lower surprise means better prediction.',
  '6.3':
    'Regularization prevents overfitting by shrinking parameter estimates toward simpler values. In a Bayesian framework, priors play the role of regularization: stronger priors pull estimates toward the prior mean and reduce sensitivity to noise.',
  '6.4':
    'Information criteria such as WAIC and PSIS estimate the expected out-of-sample performance of a model. They combine the log-predictive density with a penalty for the effective number of parameters.',
  '6.5':
    'Model comparison and model averaging use information criteria to decide which models to trust and how to combine their predictions. This section explains the difference between comparing models and averaging them.',
  '6.6': 'A summary of Chapter 6 on overfitting and information criteria.',
  '6.7': 'Practice problems for Chapter 6.',
  '7.1':
    'An interaction occurs when the effect of one variable depends on the value of another. Modeling interactions is essential when the slope of a relationship changes across groups or contexts.',
  '7.2':
    'Interactions are symmetric. If the effect of A depends on B, then the effect of B also depends on A. This symmetry has important consequences for how we interpret and visualize interaction effects.',
  '7.3':
    'When both interacting variables are continuous, the interaction is a product term in the linear model. Interpretation requires care because the effect of one variable is a linear function of the other.',
  '7.4':
    'R formula syntax provides a compact way to specify interactions. This section reviews the standard design formula notation and shows how to translate it into a model definition.',
  '7.5': 'A summary of Chapter 7 on interactions.',
  '7.6': 'Practice problems for Chapter 7.',
  '8.1':
    'Good King Markov and his island kingdom provide an intuitive metaphor for MCMC. The king visits islands with probabilities proportional to their population, creating a Markov chain that, in the long run, reflects the distribution of interest.',
  '8.2':
    'Markov Chain Monte Carlo is a family of algorithms that generate samples from a target distribution by constructing a Markov chain whose stationary distribution is the posterior. The samples are correlated but, under regularity conditions, converge to the posterior.',
  '8.3':
    'Hamiltonian Monte Carlo is a powerful MCMC algorithm that uses the gradient of the log-posterior to propose distant states with high acceptance probability. The rethinking package exposes HMC through the map2stan interface.',
  '8.4':
    'Not every Markov chain behaves well. This section covers diagnostics such as R-hat, effective sample size, and trace plots, and explains how to address common problems like divergent transitions and poor mixing.',
  '8.5': 'A summary of Chapter 8 on MCMC.',
  '8.6': 'Practice problems for Chapter 8.',
  '9.1':
    'The principle of maximum entropy selects the distribution that is most consistent with the constraints we know while making the fewest additional assumptions. It justifies many common distributions, including the Gaussian, binomial, and Poisson.',
  '9.2':
    'Generalized linear models extend the linear model to non-Gaussian outcomes by adding a link function. The link function transforms the linear predictor into the natural scale of the outcome, such as probabilities or counts.',
  '9.3':
    'Maximum entropy can also guide the choice of prior distributions. A maximum entropy prior is the least informative prior compatible with what we actually know, preventing us from smuggling in unjustified assumptions.',
  '9.4': 'A summary of Chapter 9 on big entropy and GLMs.',
  '10.1':
    'Binomial regression models binary and binomial outcomes using a logit link. The logit function maps the real line to the unit interval, ensuring that predicted probabilities are valid.',
  '10.2':
    'Poisson regression models count data using a log link. It assumes that the logarithm of the expected count is a linear function of the predictors. This section also discusses why counts often violate the Poisson assumption and how to check.',
  '10.3':
    'Real count data often show overdispersion, zero-inflation, or other features that the simple Poisson model cannot capture. Alternative models, such as the negative binomial, zero-inflated Poisson, and hurdle models, add flexibility.',
  '10.4': 'A summary of Chapter 10 on counting and classification.',
  '10.5': 'Practice problems for Chapter 10.',
  '11.1':
    'Ordered categorical outcomes, such as Likert scales, do not fit naturally into a Gaussian or binomial model. Cumulative link models assume that a latent continuous variable is cut into categories by thresholds.',
  '11.2':
    'Zero-inflated outcomes arise when the data contain more zeros than a simple count or binomial model predicts. Mixture models combine a process that generates zeros with a process that generates counts.',
  '11.3':
    'Overdispersion occurs when the observed variance exceeds what the nominal distribution allows. Beta-binomial and gamma-Poisson mixtures add a dispersion parameter to absorb this extra variation.',
  '11.4': 'A summary of Chapter 11 on monsters and mixtures.',
  '11.5': 'Practice problems for Chapter 11.',
  '12.1':
    'Multilevel models are introduced through the tadpole example. Each tank has its own survival rate, but these rates are related by a common distribution. This structure allows partial pooling of information across tanks.',
  '12.2':
    'Varying effects trade off underfitting and overfitting. Complete pooling assumes all groups are identical; no pooling estimates each group independently. Multilevel models achieve partial pooling, which usually predicts new groups better.',
  '12.3':
    'Real data often contain more than one clustering factor. Crossed and nested random effects extend the basic multilevel model to handle multiple sources of variation, such as students within schools and schools within districts.',
  '12.4':
    'Posterior predictions from multilevel models must account for the group-level uncertainty. This section shows how to generate predictions for existing groups, new groups, and the population average.',
  '12.5': 'A summary of Chapter 12 on multilevel models.',
  '12.6': 'Practice problems for Chapter 12.',
  '13.1':
    'Varying slopes extend varying intercepts by allowing the effect of a predictor to differ across groups. The same machinery of partial pooling applies, but the model now estimates a covariance matrix of intercepts and slopes.',
  '13.2':
    'The UC Berkeley admission data illustrate how varying slopes can reveal or remove apparent associations. A model with varying slopes by department shows how the relationship between gender and admission varies across departments.',
  '13.3':
    'The chimpanzee data contain multiple crossed random effects: actor, block, and treatment. A multilevel model with varying slopes can handle this complex structure without overfitting.',
  '13.4':
    'Gaussian processes model continuous categories, such as spatial locations or time points, as a multivariate normal distribution. They provide a flexible way to capture correlations that decay smoothly with distance.',
  '13.5': 'A summary of Chapter 13 on adventures in covariance.',
  '13.6': 'Practice problems for Chapter 13.',
  '14.1':
    'Measurement error occurs when predictor variables are observed with noise. A Bayesian model can include the true underlying value as a latent variable, absorbing the uncertainty into the posterior rather than ignoring it.',
  '14.2':
    'Missing data are common and can bias analyses if handled poorly. Bayesian models can impute missing values inside the model, treating them as additional parameters and propagating the uncertainty into the estimates of interest.',
  '14.3':
    'A summary of Chapter 14 on measurement error, missing data, and other opportunities.',
  '14.4': 'Practice problems for Chapter 14.',
}

const sectionDescriptionsEs: Record<string, string> = {
  '1.1':
    'Los modelos estadísticos son como gólems — criaturas poderosas que hacen exactamente lo que se les dice, pero sin sabiduría. Esta sección introduce la analogía y explica por qué los procedimientos estadísticos necesitan ingeniería cuidadosa.',
  '1.2':
    'Una crítica a la falsación popperiana ingenua en la ciencia. Las hipótesis no son modelos, y los modelos no son hipótesis. El capítulo argumenta a favor de un enfoque más matizado para la inferencia científica.',
  '1.3':
    'Tres herramientas para mejor ingeniería estadística: inferencia bayesiana, modelos multinivel y comparación de modelos mediante criterios de información. Estas forman la base del resto del libro.',
  '1.4':
    'Un resumen del Capítulo 1, recapitulando la analogía del gólem y las tres herramientas de ingeniería de golems.',
  '2.1':
    'La inferencia bayesiana como conteo de caminos a través de un jardín de datos que bifurcan. Cada observación elimina algunas posibilidades, y la posterior es proporcional al número de caminos consistentes.',
  '2.2':
    'Construyendo un modelo bayesiano paso a paso, usando el ejemplo del lanzamiento de globo. Desde una prior hasta una posterior a través de la verosimilitud.',
  '2.3':
    'Los tres componentes de un modelo bayesiano: la verosimilitud, los parámetros y la prior. Cada uno juega un papel distinto en la especificación del modelo.',
  '2.4':
    'Haciendo que el modelo funcione — calculando la posterior. Tres enfoques: aproximación por cuadrícula, aproximación cuadrática y MCMC.',
  '2.5': 'Un resumen del Capítulo 2 sobre mundos pequeños y mundos grandes.',
  '2.6': 'Problemas de práctica del Capítulo 2.',
  '3.1':
    'Muestreo de una posterior aproximada por cuadrícula para entender qué representa la distribución posterior.',
  '3.2':
    'Uso de muestras para resumir distribuciones posteriores — intervalos, estimaciones puntuales y verificaciones predictivas posteriores.',
  '3.3':
    'Uso de muestras para simular predicciones de la posterior, incluyendo distribuciones predictivas posteriores.',
  '3.4': 'Un resumen del Capítulo 3 sobre muestreo de lo imaginario.',
  '3.5': 'Problemas de práctica del Capítulo 3.',
  '4.1':
    'Por qué las distribuciones normales son normales — la distribución Gaussiana surge naturalmente al sumar muchas fluctuaciones independientes pequeñas.',
  '4.2':
    'Un lenguaje para describir modelos usando fórmulas de modelo, separando la verosimilitud del modelo lineal.',
  '4.3':
    'Un modelo Gaussiano de altura — ajustando una distribución normal simple a datos usando aproximación cuadrática.',
  '4.4':
    'Añadiendo una variable predictora al modelo — de un modelo de un solo parámetro a una regresión lineal con pendiente.',
  '4.5':
    'Regresión polinomial — modelando relaciones curvas con términos de orden superior.',
  '4.6': 'Un resumen del Capítulo 4 sobre modelos lineales.',
  '4.7': 'Problemas de práctica del Capítulo 4.',
  '5.1':
    'Asociación espuria — cuando relaciones bivariadas desaparecen o se invierten al controlar otras variables.',
  '5.2':
    'Relación enmascarada — cuando una asociación real está oculta por otra variable.',
  '5.3':
    'Cuando añadir variables perjudica — multicolinealidad y sesgo post-tratamiento.',
  '5.4':
    'Variables categóricas — manejo de predictores discretos con variables dummy y variables de índice.',
  '5.5':
    'Mínimos cuadrados ordinarios y la función lm — el enfoque frecuentista y su equivalente bayesiano.',
  '5.6': 'Un resumen del Capítulo 5 sobre modelos lineales multivariados.',
  '5.7': 'Problemas de práctica del Capítulo 5.',
  '6.1':
    'El problema con los parámetros — más parámetros no siempre significa mejores modelos. Sobreajuste y subajuste.',
  '6.2':
    'Teoría de la información y rendimiento del modelo — los fundamentos de los criterios de información.',
  '6.3':
    'Regularización — uso de priors para prevenir el sobreajuste y mejorar la predicción fuera de muestra.',
  '6.4':
    'Criterios de información — WAIC y PSIS como herramientas para comparación de modelos.',
  '6.5':
    'Uso de criterios de información para comparación y promediado de modelos.',
  '6.6':
    'Un resumen del Capítulo 6 sobre sobreajuste y criterios de información.',
  '6.7': 'Problemas de práctica del Capítulo 6.',
  '7.1':
    'Construyendo una interacción — cómo el efecto de una variable depende del valor de otra.',
  '7.2':
    'Simetría de la interacción lineal — las interacciones son simétricas, lo cual tiene importantes consecuencias interpretativas.',
  '7.3':
    'Interacciones continuas — interacciones entre variables continuas y su interpretación.',
  '7.4':
    'Interacciones en fórmulas de diseño — especificación de interacciones en la sintaxis de fórmulas de R.',
  '7.5': 'Un resumen del Capítulo 7 sobre interacciones.',
  '7.6': 'Problemas de práctica del Capítulo 7.',
  '8.1':
    'El buen Rey Markov y su reino insular — una introducción intuitiva a MCMC.',
  '8.2':
    'Markov Chain Monte Carlo — el algoritmo general para muestrear distribuciones posteriores.',
  '8.3':
    'HMC fácil con map2stan — Hamiltonian Monte Carlo con el paquete rethinking.',
  '8.4':
    'Cuidado y mantenimiento de tu cadena de Markov — diagnóstico de convergencia y solución de problemas.',
  '8.5': 'Un resumen del Capítulo 8 sobre MCMC.',
  '8.6': 'Problemas de práctica del Capítulo 8.',
  '9.1':
    'Entropía máxima — el principio que lleva a elegir distribuciones que son menos sorprendentes.',
  '9.2':
    'Modelos lineales generalizados — extendiendo el modelo lineal a resultados no Gaussianos.',
  '9.3':
    'Priors de entropía máxima — uso del principio de entropía máxima para elegir distribuciones a priori.',
  '9.4': 'Un resumen del Capítulo 9 sobre entropía y GLMs.',
  '10.1':
    'Regresión binomial — modelando resultados binarios y binomiales con enlaces logit.',
  '10.2':
    'Regresión Poisson — modelando datos de conteo con la distribución Poisson.',
  '10.3':
    'Otras regresiones de conteo — binomial negativa, inflada con ceros y modelos hurdle.',
  '10.4': 'Un resumen del Capítulo 10 sobre conteo y clasificación.',
  '10.5': 'Problemas de práctica del Capítulo 10.',
  '11.1':
    'Resultados categóricos ordenados — modelando datos ordinales con modelos de enlace acumulativo.',
  '11.2':
    'Resultados inflados con ceros — modelos de mezcla para datos con exceso de ceros.',
  '11.3':
    'Resultados sobredispersos — usando mezclas beta-binomial y gamma-Poisson.',
  '11.4': 'Un resumen del Capítulo 11 sobre monstruos y mezclas.',
  '11.5': 'Problemas de práctica del Capítulo 11.',
  '12.1':
    'Ejemplo: Renacuajos multinivel — una introducción a interceptos variables con los datos de renacuajos.',
  '12.2':
    'Efectos variables y el balance subajuste/sobreajuste — cómo el pooling parcial mejora las estimaciones.',
  '12.3': 'Más de un tipo de cluster — efectos aleatorios cruzados y anidados.',
  '12.4':
    'Predicciones posteriores multinivel — generando predicciones de modelos multinivel.',
  '12.5': 'Un resumen del Capítulo 12 sobre modelos multinivel.',
  '12.6': 'Problemas de práctica del Capítulo 12.',
  '13.1':
    'Pendientes variables por construcción — extendiendo interceptos variables a pendientes variables.',
  '13.2':
    'Ejemplo: Decisiones de admisión y género — un modelo de pendientes variables con datos de UC Berkeley.',
  '13.3':
    'Ejemplo: Chimpancés cruzados — pendientes variables con múltiples factores de agrupación.',
  '13.4':
    'Categorías continuas y el proceso Gaussiano — modelando correlaciones espaciales y temporales.',
  '13.5': 'Un resumen del Capítulo 13 sobre aventuras en covarianza.',
  '13.6': 'Problemas de práctica del Capítulo 13.',
  '14.1':
    'Error de medición — incorporando incertidumbre en variables predictoras al modelo.',
  '14.2':
    'Datos faltantes — imputación bayesiana de valores perdidos dentro del modelo.',
  '14.3':
    'Un resumen del Capítulo 14 sobre datos faltantes y otras oportunidades.',
  '14.4': 'Problemas de práctica del Capítulo 14.',
}

const exampleCodeBlocks: Record<string, string> = {
  '1.2':
    '# A model is not a hypothesis. Falsifying a model does not falsify the idea.\n# Example: Newtonian mechanics is "wrong" but still useful for predicting orbits.\n# Similarly, a statistical model can be wrong but still informative.\nplot(1:10, type = "l", main = "Models are tools, not truths")',
  '1.3':
    'library(rethinking)\n# The three tools are used together in every model.\n# Here we load the package that implements them.',
  '2.1': 'sum(dbinom(6:8, size = 9, prob = 0.5))',
  '2.2':
    'p_grid <- seq(from = 0, to = 1, length.out = 20)\nlikelihood <- dbinom(6, size = 9, prob = p_grid)\nprior <- rep(1, 20)\nposterior <- likelihood * prior\nposterior <- posterior / sum(posterior)',
  '2.3':
    '# Three components: likelihood, parameters, prior\n# Likelihood: dbinom(6, 9, p)\n# Parameter: p\n# Prior: uniform over p_grid',
  '2.4':
    'posterior_grid <- likelihood * prior\nposterior_grid <- posterior_grid / sum(posterior_grid)\nplot(p_grid, posterior_grid, type = "l", xlab = "probability of water", ylab = "posterior")',
  '3.1':
    'samples <- sample(p_grid, size = 1e4, replace = TRUE, prob = posterior_grid)\nhist(samples, breaks = 50, main = "Posterior samples", xlab = "probability of water")',
  '3.2': 'quantile(samples, c(0.05, 0.5, 0.95))\nmean(samples > 0.5)',
  '3.3':
    'simulated <- rbinom(1e4, size = 9, prob = samples)\ntable(simulated) / length(simulated)',
  '4.1':
    'set.seed(42)\nsmall_sums <- replicate(1e4, sum(runif(16, -1, 1)))\nhist(small_sums, breaks = 50, freq = FALSE, main = "Sums of many small effects")',
  '4.2':
    '# Model notation separates likelihood from linear model\n# y_i ~ Normal(mu_i, sigma)\n# mu_i = alpha + beta * x_i',
  '4.3':
    'set.seed(42)\nheight <- rnorm(1e4, mean = 178, sd = 20)\nmean(height)\nsd(height)',
  '4.4':
    'm4.3 <- quap(\n  alist(\n    height ~ dnorm(mu, sigma),\n    mu <- a + b * weight,\n    a ~ dnorm(178, 20),\n    b ~ dlnorm(0, 1),\n    sigma ~ dunif(0, 50)\n  ),\n  data = d\n)',
  '4.5':
    'm4.5 <- quap(\n  alist(\n    height ~ dnorm(mu, sigma),\n    mu <- a + b1 * weight + b2 * weight^2 + b3 * weight^3,\n    a ~ dnorm(178, 20),\n    b1 ~ dnorm(0, 1),\n    b2 ~ dnorm(0, 1),\n    b3 ~ dnorm(0, 1),\n    sigma ~ dunif(0, 50)\n  ),\n  data = d\n)',
  '5.1':
    'm5.3 <- quap(\n  alist(\n    divorce ~ dnorm(mu, sigma),\n    mu <- a + bM * marriage_s + bA * median_age_s,\n    a ~ dnorm(0, 0.2),\n    bM ~ dnorm(0, 0.5),\n    bA ~ dnorm(0, 0.5),\n    sigma ~ dexp(1)\n  ),\n  data = d\n)',
  '5.2':
    'm5.2 <- quap(\n  alist(\n    divorce ~ dnorm(mu, sigma),\n    mu <- a + bA * median_age_s,\n    a ~ dnorm(0, 0.2),\n    bA ~ dnorm(0, 0.5),\n    sigma ~ dexp(1)\n  ),\n  data = d\n)',
  '5.3': 'cor(d[, c("marriage_s", "median_age_s")])',
  '5.4':
    'm5.4 <- quap(\n  alist(\n    height ~ dnorm(mu, sigma),\n    mu <- a[sex],\n    a[sex] ~ dnorm(178, 20),\n    sigma ~ dunif(0, 50)\n  ),\n  data = d\n)',
  '5.5':
    'm_ols <- lm(divorce ~ marriage_s + median_age_s, data = d)\nsummary(m_ols)',
  '6.1':
    'n <- 20\np <- 19\ny <- rnorm(n)\nX <- matrix(rnorm(n * p), n, p)\n# More parameters than observations: perfect fit, no generalization',
  '6.2': 'p <- c(0.7, 0.2, 0.1)\nH <- -sum(p * log(p))\nH',
  '6.3':
    'm6.3 <- quap(\n  alist(\n    y ~ dnorm(mu, sigma),\n    mu <- a + b * x,\n    a ~ dnorm(0, 1),\n    b ~ dnorm(0, 1),\n    sigma ~ dexp(1)\n  ),\n  data = d\n)',
  '6.4': 'waic(m6.3, m6.6, m6.7, m6.8)',
  '6.5': 'compare(m6.3, m6.6, m6.7, m6.8)',
  '7.1':
    'm7.1 <- quap(\n  alist(\n    y ~ dnorm(mu, sigma),\n    mu <- a + bx * x + bz * z + bxz * x * z,\n    a ~ dnorm(0, 1),\n    bx ~ dnorm(0, 1),\n    bz ~ dnorm(0, 1),\n    bxz ~ dnorm(0, 1),\n    sigma ~ dexp(1)\n  ),\n  data = d\n)',
  '7.2':
    '# Interaction is symmetric: effect of x depends on z, and vice versa\ncoef(m7.1)',
  '7.3':
    'plot(d$x, d$y, col = ifelse(d$z > median(d$z), "blue", "red"), pch = 19)',
  '7.4': 'm7.4 <- lm(y ~ x * z, data = d)\nsummary(m7.4)',
  '8.1':
    'set.seed(42)\n# Metropolis-like random walk on integers 1:10\nstate <- 1\nfor (i in 1:1000) {\n  proposal <- state + sample(c(-1, 1), 1)\n  if (proposal >= 1 && proposal <= 10) state <- proposal\n}\nstate',
  '8.2':
    'posterior_samples <- rnorm(1e4, mean = 0, sd = 1)\nhist(posterior_samples, breaks = 50, main = "Samples from a posterior")',
  '8.3':
    'm8.1 <- map2stan(\n  alist(\n    height ~ dnorm(mu, sigma),\n    mu <- a + b * weight,\n    a ~ dnorm(178, 100),\n    b ~ dnorm(0, 10),\n    sigma ~ dcauchy(0, 2)\n  ),\n  data = d,\n  warmup = 1000,\n  iter = 4000,\n  chains = 4\n)',
  '8.4': 'precis(m8.1, depth = 2)\n# Check R-hat near 1 and high n_eff',
  '9.1':
    'x <- 0:10\n# Maximum entropy distribution for fixed mean\np <- exp(-x) / sum(exp(-x))\nbarplot(p, names.arg = x)',
  '9.2': 'm9.2 <- glm(y ~ x, family = poisson, data = d)\nsummary(m9.2)',
  '9.3':
    'p_grid <- seq(0, 1, length.out = 100)\nmaxent_prior <- dbeta(p_grid, 2, 2)\nplot(p_grid, maxent_prior, type = "l")',
  '10.1':
    'm10.2 <- map2stan(\n  alist(\n    pulled_left ~ dbinom(1, p),\n    logit(p) <- a + bp * prosoc_left,\n    a ~ dnorm(0, 10),\n    bp ~ dnorm(0, 10)\n  ),\n  data = d\n)',
  '10.2':
    'm10.4 <- map2stan(\n  alist(\n    total_tools ~ dpois(lambda),\n    log(lambda) <- a + bp * log_pop + bc * contact_high,\n    a ~ dnorm(0, 10),\n    bp ~ dnorm(0, 1),\n    bc ~ dnorm(0, 1)\n  ),\n  data = d\n)',
  '10.3':
    'm10.5 <- map2stan(\n  alist(\n    y ~ dnbinom(mu, size),\n    log(mu) <- a + b * x,\n    a ~ dnorm(0, 10),\n    b ~ dnorm(0, 1),\n    size ~ dexp(0.01)\n  ),\n  data = d\n)',
  '11.1':
    'm11.1 <- map2stan(\n  alist(\n    response ~ dordlogit(phi, cutpoints),\n    phi <- bA * action + bI * intention + bC * contact,\n    c(bA, bI, bC) ~ dnorm(0, 10),\n    cutpoints ~ dnorm(0, 10)\n  ),\n  data = d\n)',
  '11.2':
    'm11.2 <- map2stan(\n  alist(\n    y ~ dzipois(p, lambda),\n    logit(p) <- a1 + b1 * x,\n    log(lambda) <- a2 + b2 * x,\n    c(a1, a2) ~ dnorm(0, 10),\n    c(b1, b2) ~ dnorm(0, 1)\n  ),\n  data = d\n)',
  '11.3':
    'm11.3 <- map2stan(\n  alist(\n    y ~ dbetabinomial(size, pbar, theta),\n    logit(pbar) <- a + b * x,\n    a ~ dnorm(0, 10),\n    b ~ dnorm(0, 1),\n    theta ~ dexp(1)\n  ),\n  data = d\n)',
  '12.1':
    'm12.1 <- map2stan(\n  alist(\n    survival ~ dbinom(density, p),\n    logit(p) <- a + g_tank[tank],\n    a ~ dnorm(0, 5),\n    g_tank[tank] ~ dnorm(0, sigma_tank),\n    sigma_tank ~ dcauchy(0, 1)\n  ),\n  data = d\n)',
  '12.2':
    'coef(m12.1)\n# Compare tank estimates to no-pooling and complete-pooling estimates',
  '12.3':
    'm12.3 <- map2stan(\n  alist(\n    y ~ dnorm(mu, sigma),\n    mu <- a_bar + a_actor[actor] + a_block[block],\n    a_bar ~ dnorm(0, 10),\n    a_actor[actor] ~ dnorm(0, sigma_actor),\n    a_block[block] ~ dnorm(0, sigma_block),\n    c(sigma_actor, sigma_block, sigma) ~ dexp(1)\n  ),\n  data = d\n)',
  '12.4':
    'post <- extract.samples(m12.1)\nmu_tank <- sapply(1:max(d$tank), function(i) plogis(post$a + post$g_tank[,i]))\nplot(apply(mu_tank, 2, mean), xlab = "tank", ylab = "predicted survival")',
  '13.1':
    'm13.1 <- map2stan(\n  alist(\n    y ~ dnorm(mu, sigma),\n    mu <- a_cafe[cafe] + b_cafe[cafe] * afternoon,\n    c(a_cafe, b_cafe)[cafe] ~ dmvnorm2(c(a, b), sigma_cafe, Rho),\n    a ~ dnorm(0, 10),\n    b ~ dnorm(0, 10),\n    sigma_cafe ~ dcauchy(0, 2),\n    Rho ~ dlkjcorr(4),\n    sigma ~ dexp(1)\n  ),\n  data = d\n)',
  '13.2':
    'm13.2 <- map2stan(\n  alist(\n    admit ~ dbinom(applications, p),\n    logit(p) <- a_dept[dept] + b_dept[dept] * male,\n    c(a_dept, b_dept)[dept] ~ dmvnorm2(c(a, b), sigma_dept, Rho),\n    a ~ dnorm(0, 10),\n    b ~ dnorm(0, 10),\n    sigma_dept ~ dcauchy(0, 2),\n    Rho ~ dlkjcorr(4)\n  ),\n  data = d\n)',
  '13.3':
    'm13.4 <- map2stan(\n  alist(\n    pulled_left ~ dbinom(1, p),\n    logit(p) <- a + b[treatment] + a_actor[actor] + a_block[block],\n    b[treatment] ~ dnorm(0, 1),\n    a_actor[actor] ~ dnorm(0, sigma_actor),\n    a_block[block] ~ dnorm(0, sigma_block),\n    c(sigma_actor, sigma_block) ~ dexp(1)\n  ),\n  data = d\n)',
  '13.4':
    '# Gaussian process requires covariance matrix\nD <- dist(x)\nK <- exp(-D^2 / (2 * ell^2))',
  '14.1':
    'm14.1 <- map2stan(\n  alist(\n    y ~ dnorm(mu, sigma),\n    mu <- a + b * x_true,\n    x_true ~ dnorm(x_obs, x_sd),\n    a ~ dnorm(0, 10),\n    b ~ dnorm(0, 1),\n    sigma ~ dexp(1)\n  ),\n  data = d\n)',
  '14.2':
    'm14.2 <- map2stan(\n  alist(\n    y ~ dnorm(mu, sigma),\n    mu <- a + b * x_impute,\n    x_impute ~ dnorm(x_obs, x_sd),\n    a ~ dnorm(0, 10),\n    b ~ dnorm(0, 1),\n    sigma ~ dexp(1)\n  ),\n  data = d\n)',
}

const mathFormulas: Record<string, string> = {
  '1.1':
    '$$\\text{model} + \\text{data} \\rightarrow \\text{posterior} \\rightarrow \\text{decision}$$',
  '1.2':
    '$$\\text{model} \\neq \\text{hypothesis}, \\quad \\text{falsify model} \\neq \\text{falsify idea}$$',
  '1.3':
    '$$\\underbrace{p(\\theta|D)}_{\\text{posterior}} \\propto \\underbrace{p(D|\\theta)}_{\\text{likelihood}} \\underbrace{p(\\theta)}_{\\text{prior}}$$',
  '2.1': '$$P(H|D) = \\frac{P(D|H) \\cdot P(H)}{P(D)}$$',
  '2.2': '$$p(\\theta|D) \\propto p(D|\\theta) \\cdot p(\\theta)$$',
  '2.3': '$$p(D) = \\int p(D|\\theta) \\cdot p(\\theta) \\ d\\theta$$',
  '2.4':
    '$$\\text{posterior} = \\frac{\\text{likelihood} \\times \\text{prior}}{\\text{evidence}}$$',
  '3.1':
    '$$\\hat{E}[f(\\theta)] \\approx \\frac{1}{S} \\sum_{s=1}^{S} f(\\theta_s)$$',
  '3.2':
    '$$\\text{Pr}(\\theta_{\\text{low}} < \\theta < \\theta_{\\text{high}} | D) = 0.90$$',
  '3.3':
    '$$p(y_{\\text{new}}|D) = \\int p(y_{\\text{new}}|\\theta) \\cdot p(\\theta|D) \\ d\\theta$$',
  '4.1':
    '$$p(x) = \\frac{1}{\\sqrt{2\\pi}\\sigma} \\exp\\left(-\\frac{(x-\\mu)^2}{2\\sigma^2}\\right)$$',
  '4.2':
    '$$y_i \\sim f(\\theta_i), \\quad g(\\theta_i) = \\alpha + \\beta x_i$$',
  '4.3': '$$h_i \\sim \\text{Normal}(\\mu, \\sigma)$$',
  '4.4':
    '$$\\mu_i = \\alpha + \\beta x_i, \\quad h_i \\sim \\text{Normal}(\\mu_i, \\sigma)$$',
  '4.5':
    '$$\\mu_i = \\alpha + \\beta_1 x_i + \\beta_2 x_i^2 + \\beta_3 x_i^3$$',
  '5.1': '$$D_i = \\alpha + \\beta_M M_i + \\beta_A A_i + \\epsilon_i$$',
  '5.2':
    '$$\\text{total effect} = \\text{direct effect} + \\text{indirect effect}$$',
  '5.3':
    '$$\\text{SE}(\\hat{\\beta}) \\nearrow \\quad \\text{as} \\quad \\text{cor}(X_1, X_2) \\nearrow 1$$',
  '5.4': '$$\\mu_i = \\alpha_{\\text{group}[i]} + \\beta x_i$$',
  '5.5': '$$\\hat{\\beta}_{\\text{OLS}} = (X^T X)^{-1} X^T y$$',
  '6.1':
    '$$\\text{Training deviance} < \\text{Test deviance} \\quad \\text{(overfitting)}$$',
  '6.2': '$$H(p) = -\\sum_{i} p_i \\log p_i$$',
  '6.3':
    '$$\\hat{\\theta}_{\\text{Bayes}} = \\arg\\max_\\theta \\left\\{ \\log p(D|\\theta) + \\log p(\\theta) \\right\\}$$',
  '6.4': '$$\\text{WAIC} = -2(\\text{lppd} - p_\\text{WAIC})$$',
  '6.5': '$$p(\\tilde{y}|D) = \\sum_{m} w_m \\ p(\\tilde{y}|D, m)$$',
  '7.1':
    '$$\\mu_i = \\alpha + \\beta_1 x_i + \\beta_2 z_i + \\beta_3 x_i z_i$$',
  '7.2': '$$\\frac{\\partial \\mu}{\\partial x} = \\beta_1 + \\beta_3 z$$',
  '7.3':
    '$$\\mu_i = \\alpha + \\beta_x x_i + \\beta_z z_i + \\beta_{xz} x_i z_i$$',
  '7.4': '$$y \\sim x * z \\equiv y \\sim x + z + x:z$$',
  '8.1': "$$\\pi_{t+1}(x) = \\int T(x|x') \\pi_t(x') \\ dx'$$",
  '8.2': '$$p(\\theta | D) = \\frac{p(D|\\theta) \\cdot p(\\theta)}{p(D)}$$',
  '8.3':
    '$$p(\\theta | D) \\propto \\prod_{i=1}^{n} p(y_i | \\theta) \\cdot p(\\theta)$$',
  '8.4': '$$\\hat{R} \\approx 1, \\quad \\text{ESS} \\gg 1000$$',
  '9.1': '$$H(p) = -\\sum_x p(x) \\log p(x)$$',
  '9.2': '$$g(\\mathbb{E}[y_i]) = \\alpha + \\beta x_i$$',
  '9.3':
    '$$p(\\theta) = \\arg\\max_{q} H(q) \\quad \\text{s.t.} \\quad \\mathbb{E}_q[f(\\theta)] = \\bar{f}$$',
  '10.1':
    '$$\\text{logit}(p_i) = \\alpha + \\beta_p x_i, \\quad y_i \\sim \\text{Binomial}(n_i, p_i)$$',
  '10.2':
    '$$\\log(\\lambda_i) = \\alpha + \\beta x_i, \\quad y_i \\sim \\text{Poisson}(\\lambda_i)$$',
  '10.3': '$$\\text{Var}(y_i) = \\lambda_i + \\frac{\\lambda_i^2}{\\phi}$$',
  '11.1':
    '$$\\log\\left\\{\\frac{\\text{Pr}(y_i \\leq k)}{1 - \\text{Pr}(y_i \\leq k)}\\right\\} = \\alpha_k - \\phi_i$$',
  '11.2':
    '$$p(y_i) = \\begin{cases} \\pi + (1-\\pi) p_{\\text{count}}(0) & y_i = 0 \\\\ (1-\\pi) p_{\\text{count}}(y_i) & y_i > 0 \\end{cases}$$',
  '11.3':
    '$$\\text{Var}(y_i) = \\mu_i \\left(1 + \\frac{\\mu_i}{\\phi}\\right)$$',
  '12.1':
    '$$\\text{logit}(p_{tank}) = \\alpha + \\gamma_{tank}, \\quad \\gamma_{tank} \\sim \\text{Normal}(0, \\sigma_\\gamma)$$',
  '12.2':
    '$$\\hat{\\gamma}_j = \\frac{\\sigma_\\gamma^2}{\\sigma_\\gamma^2 + \\sigma_y^2/n_j} \\bar{y}_j + \\frac{\\sigma_y^2/n_j}{\\sigma_\\gamma^2 + \\sigma_y^2/n_j} \\bar{y}$$',
  '12.3': '$$\\text{logit}(p_{i}) = \\alpha_{j[i]} + \\beta_{k[i]} x_i$$',
  '12.4':
    '$$\\tilde{y}_{j} \\sim \\int p(\\tilde{y}_j | \\theta_j) \\ p(\\theta_j | D) \\ d\\theta_j$$',
  '13.1':
    '$$\\begin{pmatrix} \\gamma_j \\\\ \\beta_j \\end{pmatrix} \\sim \\text{MVNormal}\\left(\\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}, \\begin{pmatrix} \\sigma_\\gamma^2 & \\rho\\sigma_\\gamma\\sigma_\\beta \\\\ \\rho\\sigma_\\gamma\\sigma_\\beta & \\sigma_\\beta^2 \\end{pmatrix}\\right)$$',
  '13.2':
    '$$\\text{logit}(p_{ij}) = \\alpha_{\\text{dept}[j]} + \\beta_{\\text{dept}[j]} \\cdot \\text{male}_i$$',
  '13.3':
    '$$\\text{logit}(p_i) = \\alpha + \\beta_{\\text{treat}[i]} + \\alpha_{\\text{actor}[i]} + \\alpha_{\\text{block}[i]}$$',
  '13.4':
    "$$\\text{Cov}(f(x), f(x')) = \\sigma^2 \\exp\\left(-\\frac{(x-x')^2}{2\\ell^2}\\right)$$",
  '14.1':
    '$$x_i^* \\sim \\text{Normal}(x_i, \\sigma_{x_i}), \\quad y_i = \\alpha + \\beta x_i^* + \\epsilon_i$$',
  '14.2':
    '$$y_i = \\alpha + \\beta x_i^* + \\epsilon_i \\quad \\text{with} \\quad x_i^* \\sim \\text{Normal}(x_i, \\sigma_x)$$',
}

const theoryBlocks: Record<string, string> = {
  '1.1':
    'The golem analogy reminds us that a statistical model is a machine built from assumptions. It will run faithfully, but it cannot tell us whether the assumptions are wise. The first duty of a modeler is to understand the machinery, the second is to question it, and the third is to compare it with plausible alternatives. This section lays the philosophical foundation for the rest of the book: statistics as engineering, not alchemy.',
  '1.2':
    'Popperian falsification is a useful ideal, but it is rarely operational in practice. A model is a collection of assumptions, and many different models can embody the same scientific idea. When a model fails, we can repair the model without abandoning the idea. The lesson is humility: we should treat models as provisional tools that help us learn from data, not as final proofs or oracles.',
  '1.3':
    'Bayesian inference gives us a principled way to update beliefs. Multilevel models let us share information across groups, avoiding both overfitting and underfitting. Information criteria let us compare models and estimate which will predict new data best. Together these tools form a coherent workflow: specify, fit, critique, and compare.',
  '2.1':
    'The garden of forking data is the most intuitive introduction to Bayesian updating. Before seeing data, many possible histories are consistent with our beliefs. Each observation rules out some histories and leaves others. The posterior probability of any hypothesis is proportional to the number of histories that remain consistent with both the hypothesis and the data. This counting argument is the soul of Bayes theorem.',
  '2.2':
    'A complete Bayesian model has three parts. The likelihood tells us how the data are generated for each parameter value. The parameters are the unknown quantities we want to learn. The prior encodes what we know before seeing the data. These three pieces are multiplied together and normalized to produce the posterior, which is a distribution over parameter values that is compatible with everything we know.',
  '2.3':
    'The likelihood, the parameters, and the prior each have a distinct role. Confusing them leads to common mistakes. The likelihood is not a probability over parameters; it is a probability over data. The prior is not a prejudice; it is a model of what we know before the experiment. The parameters are not the truth; they are convenient quantities that index a family of possible data-generating processes.',
  '2.4':
    'Computing the posterior is the practical heart of Bayesian statistics. Grid approximation is exact but exponential in the number of parameters. Quadratic approximation is fast and accurate when the posterior is approximately bell-shaped. Markov Chain Monte Carlo is flexible and scales to high-dimensional models, though it requires careful diagnosis.',
  '3.1':
    'Sampling is the Swiss Army knife of Bayesian computation. Once we have a sample from the posterior, we can estimate any posterior quantity by computing the corresponding function on the sample. The sample average approximates the posterior mean, the sample quantiles approximate credible intervals, and the sample indicator functions approximate posterior probabilities. This turns integration into counting.',
  '3.2':
    'A posterior distribution is a complete answer to the question "What do we know about the parameters?" A point estimate discards uncertainty. A credible interval summarizes where most of the probability mass lies. The highest posterior density interval is often more informative than equal-tailed intervals because it respects the shape of the posterior.',
  '3.3':
    'Posterior prediction asks what new data would look like, given what we have learned. We draw a parameter value from the posterior, then simulate new data from the likelihood evaluated at that parameter value. Repeating this process gives a predictive distribution that accounts for both sampling uncertainty and parameter uncertainty.',
  '4.1':
    'The Gaussian distribution deserves its central place because it arises when many small, independent effects add up. The central limit theorem explains this emergence. For this reason, a normal distribution is a natural starting point for measurement error and biological variation. It is not a law of nature, but it is an excellent default when we do not know the exact generating process.',
  '4.2':
    'Writing a model as a list of probability statements and deterministic equations is the best way to avoid confusion. The likelihood states how the data are distributed. The linear model specifies how the parameters of that distribution depend on predictors. Separating the two makes the model transparent and easy to extend.',
  '4.3':
    'A Gaussian model of height is the simplest regression model without a predictor. It has two parameters: a mean and a standard deviation. The posterior tells us the plausible values of these parameters given the data. This model is the building block from which we add predictors, interactions, and random effects.',
  '4.4':
    'Linear regression models the expected value of the outcome as a linear combination of predictors. The slope represents the change in the expected outcome per unit change in the predictor, holding everything else constant. The residual standard deviation captures the variation of the observations around the fitted line. Priors for the slope and intercept encode how steep or high the relationship can plausibly be.',
  '4.5':
    'Polynomial regression adds powers of a predictor to capture curvature. It is useful when the relationship is smooth but nonlinear. However, high-degree polynomials can wiggle wildly between data points, overfitting the sample. A modeler should prefer simpler curves unless the data or theory strongly demand more complexity.',
  '5.1':
    'Spurious associations are common because real data often contain confounding variables. A confounder is a cause of both the predictor and the outcome. If we ignore it, the predictor and the outcome appear related even when they are not. Multiple regression can remove the confounding by estimating the association within levels of the confounder.',
  '5.2':
    'A masked relationship occurs when a confounder suppresses the association between a predictor and an outcome. In the raw data, the predictor and the outcome seem unrelated. After adding the confounder, the association emerges. This is the opposite of a spurious association and shows that model selection is not just about adding controls; it is about building a causal story.',
  '5.3':
    'Adding variables is not always innocent. Multicollinearity occurs when two predictors are highly correlated, making it hard to distinguish their effects. Post-treatment bias occurs when we control for a consequence of the predictor, accidentally blocking the causal path we want to estimate. A good modeler must reason about the causal structure, not just the correlations.',
  '5.4':
    'Categorical variables can be encoded in several ways. Dummy variables compare each category to a reference. Index variables assign a separate parameter to each category. In Bayesian models, index variables are often preferable because they avoid the awkward interpretation of dummy contrasts and they fit naturally with multilevel models.',
  '5.5':
    'Ordinary least squares finds the line that minimizes the sum of squared residuals. It is fast and widely used, but it assumes a single best fit rather than a posterior distribution. The Bayesian analogue with flat priors gives similar point estimates but also provides uncertainty and lets us incorporate prior information when it is available.',
  '6.1':
    'Overfitting is the central disease of statistical modeling. A model with many parameters can fit the sample data almost perfectly, but it may perform poorly on new data because it has learned the noise rather than the signal. The goal is not to fit the data we have; it is to predict the data we will get.',
  '6.2':
    'Information theory measures the surprise of a model. A good model assigns high probability to the events that actually happen and low probability to the events that do not. The expected log-probability, also known as the expected log-likelihood, is the natural measure of predictive accuracy. The better the model, the less surprised it is by new data.',
  '6.3':
    'Regularization shrinks estimates toward simpler values, reducing overfitting. In Bayesian statistics, priors are the regularizers. A strong prior pulls the posterior toward the prior mean, reducing the influence of noise. This is not cheating; it is a principled way to incorporate what we know about the parameters before seeing the data.',
  '6.4':
    'Information criteria estimate the expected out-of-sample performance of a model. WAIC uses the log pointwise predictive density and penalizes the effective number of parameters. PSIS, also known as Pareto-smoothed importance sampling, provides a robust estimate of the leave-one-out cross-validation score. Both are based on the same information-theoretic principle.',
  '6.5':
    'Model comparison asks which model is best. Model averaging asks how to combine predictions from several models. The best model is not always adequate; averaging can improve predictions when multiple models fit the data reasonably well. The weights for averaging can be derived from information criteria, such as Akaike weights.',
  '7.1':
    'An interaction means that the effect of one predictor depends on the value of another. Without an interaction, the model assumes that the slope of one predictor is the same for all values of the other. With an interaction, the slope changes, allowing the model to capture moderation. This is essential when theory or data suggest that a relationship is not uniform.',
  '7.2':
    'Interactions are symmetric. If the effect of A depends on B, then the effect of B also depends on A. This symmetry means that the same interaction term can be visualized in two ways. When interpreting an interaction, it helps to plot the expected outcome at several values of the moderating variable.',
  '7.3':
    'When both predictors are continuous, the interaction is a product term. The slope of one predictor is then a linear function of the other. Interpretation is easiest when we evaluate the slope at meaningful values of the moderator, such as the mean, one standard deviation below, and one standard deviation above.',
  '7.4':
    'R design formulas provide a compact notation for main effects and interactions. The formula `y ~ x * z` includes both main effects and the interaction. The formula `y ~ x + z + x:z` is equivalent. Understanding this notation helps translate statistical models into code and communicate them to others.',
  '8.1':
    'Good King Markov moves between islands according to a simple rule: propose a neighboring island and accept or reject the proposal based on the relative populations. The remarkable fact is that this process produces a sequence of visits whose long-run distribution matches the distribution of island populations. This is the essence of Metropolis sampling.',
  '8.2':
    'MCMC generates dependent samples from the posterior. The dependence is a feature, not a bug: it allows the sampler to explore the parameter space without knowing the exact shape of the posterior. Under mild conditions, the samples converge to the posterior, and we can use them for inference just as we use independent samples.',
  '8.3':
    'Hamiltonian Monte Carlo exploits the geometry of the posterior surface. It uses the gradient of the log-posterior to move along contours of high probability, proposing distant states that are likely to be accepted. The rethinking package makes this power accessible through the `map2stan` interface, which translates model formulas into Stan code.',
  '8.4':
    'A Markov chain is only useful if it has converged. R-hat compares the variance within and between chains. Effective sample size tells us how many independent samples our autocorrelated draws are worth. Divergent transitions in HMC signal regions of high curvature that the sampler cannot explore accurately.',
  '9.1':
    'Maximum entropy is a principle of honest ignorance. Given the constraints we know, we choose the distribution that is otherwise as uniform as possible. This justifies many common distributions: the Gaussian arises from a constraint on mean and variance, the binomial from a constraint on expected counts, and the Poisson from a constraint on rate.',
  '9.2':
    'Generalized linear models extend the linear model by adding a link function. The linear predictor is no longer constrained to equal the expected value of the outcome. Instead, it is transformed to the natural scale of the outcome. For binary outcomes we use the logit link; for counts we use the log link; for positive outcomes we might use the log or inverse link.',
  '9.3':
    'Maximum entropy priors are the least informative priors consistent with what we know. If we know only the mean and variance, the maximum entropy prior is Gaussian. If we know only the mean rate, it is exponential. This prevents us from adding information that we do not have, which is essential for scientific objectivity.',
  '10.1':
    'Binomial regression is the natural model for successes and failures. The logit link maps the real line to the unit interval, so predicted probabilities are always valid. The coefficients are log-odds, which can be transformed into odds ratios for interpretation. The model is a direct generalization of the linear model to binary outcomes.',
  '10.2':
    'Poisson regression models counts using a log link. The mean of the Poisson distribution equals its variance, so overdispersion is a common violation. When the variance exceeds the mean, the model underpredicts uncertainty. Diagnostic plots of residuals and posterior predictive checks can reveal this problem.',
  '10.3':
    'Real counts often have more variance than the Poisson allows. The negative binomial adds a dispersion parameter. The zero-inflated Poisson adds a separate process for zeros. The hurdle model separates the decision to count from the count itself. Choosing among these models depends on why the data depart from the Poisson.',
  '11.1':
    'Ordered categorical outcomes, such as Likert scales, have a natural order but no fixed spacing. A cumulative link model assumes a latent continuous variable that is cut into categories by thresholds. The predictors shift the latent variable, and the thresholds determine the boundaries between response categories.',
  '11.2':
    'Zero-inflated data arise when zeros come from two different processes. One process always produces zero, while the other produces a count that may or may not be zero. A mixture model combines these processes. This is common in ecology, where some sites are unsuitable for the species and others have zero counts by chance.',
  '11.3':
    'Overdispersion means the data are more variable than the nominal distribution predicts. The beta-binomial distribution adds dispersion to the binomial, and the gamma-Poisson distribution adds dispersion to the Poisson. These models are often better descriptions of real data, especially when observations are clustered.',
  '12.1':
    'Multilevel models are models within models. The data are grouped, and each group has its own parameters. The group parameters are drawn from a common distribution, which links the groups together. This partial pooling shares information across groups, giving better estimates for groups with little data.',
  '12.2':
    'Partial pooling is the compromise between complete pooling and no pooling. Complete pooling ignores group differences. No pooling treats each group as independent. Partial pooling shrinks group estimates toward the overall mean, with the amount of shrinkage depending on the group size and the between-group variation.',
  '12.3':
    'Many datasets have multiple sources of clustering. Students are nested in schools, schools are nested in districts, and districts are nested in states. Actors and blocks are crossed. Multilevel models can handle these structures by adding random effects for each clustering factor.',
  '12.4':
    'Predictions from multilevel models must account for uncertainty at every level. We can predict for an existing group, for a new group, or for the population average. Each type of prediction requires a different sampling strategy because the uncertainty about the group effects differs.',
  '13.1':
    'Varying slopes extend the multilevel framework by allowing the effect of a predictor to differ across groups. The model estimates a covariance matrix that captures how intercepts and slopes covary. This is more realistic than varying intercepts alone, because groups that start high may also change faster or slower.',
  '13.2':
    "The UC Berkeley admission data are a classic example of Simpson's paradox. In the aggregate data, women appear less likely to be admitted. Within departments, the pattern often reverses or disappears. A varying slopes model by department can reveal how the gender-admission association varies across fields.",
  '13.3':
    'The chimpanzee prosociality experiment has multiple randomization factors: actor, block, and treatment. A multilevel model with varying slopes by actor and block can handle this structure without overfitting. The model estimates the average treatment effect while allowing individual chimpanzees to respond differently.',
  '13.4':
    'Gaussian processes model functions as multivariate normal distributions. The covariance function determines how similar values are at nearby points. A squared exponential covariance function produces smooth functions, while other covariance functions produce rougher or periodic functions. Gaussian processes are useful for spatial and temporal data.',
  '14.1':
    'Measurement error in predictors attenuates estimated associations. A Bayesian model treats the true predictor values as latent variables. The observed values are noisy measurements of the true values. The model estimates the true values and the regression parameters simultaneously, propagating the uncertainty.',
  '14.2':
    'Missing data are not merely a nuisance; they are a modeling opportunity. Bayesian models can impute missing values inside the model by treating them as additional parameters. This is multiple imputation within the posterior, and it naturally accounts for the uncertainty in the imputed values when estimating the parameters of interest.',
  '1.4':
    'Chapter 1 reminds us that statistical models are golems: powerful but mindless. The three tools of golem engineering — Bayesian inference, multilevel models, and information criteria — provide a coherent framework for building, critiquing, and comparing models. The rest of the book develops each tool in depth.',
  '2.5':
    'Chapter 2 establishes the distinction between the small world of the model and the large world of reality. The small world is the mathematical model we build; the large world is the complex reality we hope to understand. Bayesian inference bridges the two by updating the small world in light of data from the large world.',
  '2.6':
    'The practice problems for Chapter 2 reinforce the garden of forking data and the mechanics of Bayesian updating. They ask you to compute posteriors by hand, explore the effect of different priors, and compare grid approximation to analytical solutions.',
  '3.4':
    'Chapter 3 shows that sampling is the universal solvent of Bayesian computation. Once you can draw samples from the posterior, every question about parameters becomes an empirical question: compute the function on the sample and take the average. This unifies intervals, predictions, and model comparison.',
  '3.5':
    'The practice problems for Chapter 3 ask you to sample from posteriors, compute credible intervals, and simulate posterior predictive distributions. They emphasize that the posterior is a distribution, not a point, and that summaries should preserve uncertainty.',
  '4.6':
    'Chapter 4 introduces the linear model, the workhorse of statistics. The Gaussian distribution provides the likelihood, and the linear predictor captures the relationship between predictors and outcome. The key lessons are: choose priors carefully, interpret coefficients in context, and check the model with posterior predictive simulations.',
  '4.7':
    'The practice problems for Chapter 4 ask you to fit linear and polynomial regressions, interpret posterior intervals, and compare models with different predictors. They reinforce the importance of prior predictive checks and the dangers of overfitting with high-degree polynomials.',
  '5.6':
    'Chapter 5 warns that multiple regression is not a magic wand. Adding variables can reveal, mask, or distort associations. The key is to reason about causal structure, not just statistical significance. Multicollinearity, post-treatment bias, and confounding are all consequences of ignoring the causal graph.',
  '5.7':
    'The practice problems for Chapter 5 ask you to fit multivariate regressions, diagnose multicollinearity, and explore the effect of adding or removing variables. They reinforce the lesson that model specification should be guided by causal reasoning, not by automated variable selection.',
  '6.6':
    'Chapter 6 introduces the information-theoretic foundation of model comparison. Overfitting is the central disease, regularization is the cure, and information criteria are the diagnostic. WAIC and PSIS estimate out-of-sample performance without leaving the sample, making them practical tools for everyday modeling.',
  '6.7':
    'The practice problems for Chapter 6 ask you to compute WAIC for several models, compare them, and perform model averaging. They reinforce the idea that model comparison is not about finding the true model but about finding the model that predicts best.',
  '7.5':
    'Chapter 7 shows that interactions are essential for capturing context-dependent effects. An interaction means that the effect of one variable depends on another. Without interactions, the model assumes uniform effects, which is rarely realistic. The key is to specify interactions based on theory, not just significance.',
  '7.6':
    'The practice problems for Chapter 7 ask you to fit models with interactions, interpret the coefficients, and visualize the predicted effects. They reinforce the symmetry of interactions and the importance of plotting predictions at multiple values of the moderator.',
  '8.5':
    'Chapter 8 demystifies MCMC. The key insight is that a Markov chain can sample from any distribution, including a posterior, without knowing its normalizing constant. HMC makes this efficient by using the gradient. Diagnostics like R-hat and effective sample size tell us when the chain has converged.',
  '8.6':
    'The practice problems for Chapter 8 ask you to run MCMC on simple models, diagnose convergence, and compare HMC with grid approximation. They reinforce the idea that MCMC is a tool, not a black box, and that understanding its mechanics is essential for using it well.',
  '9.4':
    'Chapter 9 connects maximum entropy to generalized linear models. The principle of maximum entropy justifies the choice of likelihood: Gaussian for continuous, binomial for binary, Poisson for counts. The link function extends the linear model to non-Gaussian outcomes, making GLMs a natural generalization.',
  '10.4':
    'Chapter 10 applies GLMs to count data. Binomial regression handles successes and failures, Poisson regression handles counts, and extensions like the negative binomial handle overdispersion. The key lesson is that the likelihood must match the data-generating process, or the model will mislead.',
  '10.5':
    'The practice problems for Chapter 10 ask you to fit binomial and Poisson regressions, check for overdispersion, and compare models with information criteria. They reinforce the importance of posterior predictive checks for assessing whether the likelihood fits the data.',
  '11.4':
    'Chapter 11 extends GLMs to ordered, zero-inflated, and overdispersed outcomes. These models are mixtures: they combine two processes in a single likelihood. The key lesson is that real data often violate the assumptions of simple distributions, and mixture models provide a principled way to handle these violations.',
  '11.5':
    'The practice problems for Chapter 11 ask you to fit ordered logit, zero-inflated Poisson, and beta-binomial models. They reinforce the idea that the choice of likelihood is a modeling decision, not a default, and that comparing likelihoods with WAIC is part of the modeling workflow.',
  '12.5':
    'Chapter 12 introduces multilevel models, which add structure to the parameters themselves. Group-level parameters are drawn from a population distribution, creating partial pooling. This improves estimates for groups with little data and provides a natural framework for handling clustered, nested, and crossed data.',
  '12.6':
    'The practice problems for Chapter 12 ask you to fit multilevel models, compare pooled and unpooled estimates, and generate posterior predictions for new groups. They reinforce the idea that partial pooling is a compromise between underfitting and overfitting, guided by the data and the model structure.',
  '13.5':
    'Chapter 13 extends multilevel models to varying slopes and Gaussian processes. Varying slopes allow the effect of a predictor to differ across groups, while Gaussian processes model continuous categories like space and time. The common thread is covariance: the model learns how parameters relate to each other.',
  '13.6':
    'The practice problems for Chapter 13 ask you to fit varying slopes models, interpret covariance matrices, and explore Gaussian process priors. They reinforce the idea that modeling covariance is as important as modeling means, especially when groups differ in how they respond to predictors.',
  '14.3':
    'Chapter 14 shows that measurement error and missing data are not problems to ignore but opportunities to model. By treating unknown values as parameters, Bayesian models propagate uncertainty naturally. This improves both the estimates and the honesty of the conclusions.',
  '14.4':
    'The practice problems for Chapter 14 ask you to fit models with measurement error and missing data, and to compare the results with naive analyses that drop or ignore problematic observations. They reinforce the idea that ignoring uncertainty in data is itself a modeling decision, and often a bad one.',
}

const explanationBlocks: Record<string, string> = {
  '1.2':
    'This simple plot illustrates that models are tools, not truths. A model can be wrong in its details yet still capture useful patterns. The lesson is that we should not abandon a scientific idea just because a particular model of it fails. Instead, we should build better models.',
  '1.3':
    'The `rethinking` package bundles the three tools of the book: Bayesian inference, multilevel models, and model comparison. Loading it is the first step in any analysis that follows the book. The functions `quap`, `map2stan`, `waic`, and `compare` are all provided by this package.',
  '2.1':
    'The `dbinom` function computes the binomial probability of observing a given number of successes. The expression `6:8` is shorthand for the vector 6, 7, 8. Summing these probabilities gives the probability of observing at least six water counts in nine globe tosses, assuming the globe is equally likely to land on water or land.',
  '2.2':
    'We create a grid of 20 possible values for the proportion of water. For each value we compute the likelihood of observing 6 waters in 9 tosses. We multiply the likelihood by a uniform prior and normalize. The resulting vector is the posterior probability for each grid point.',
  '2.3':
    'This comment block lists the three components of the model. The likelihood is the binomial probability of the data. The parameter is the proportion of water. The prior is uniform over the grid. Keeping these components separate makes the model transparent and easy to modify.',
  '2.4':
    'The posterior is computed by multiplying likelihood and prior, then normalizing. The plot shows the posterior distribution over the proportion of water. The peak is near the observed proportion, but the distribution reflects the uncertainty due to the small sample size.',
  '3.1':
    'The `sample` function draws 10,000 values from the grid, with probabilities proportional to the posterior. Each draw is a plausible value of the proportion. The histogram of these draws approximates the posterior distribution, and any summary can be computed from them.',
  '3.2':
    'The `quantile` function computes the 5th, 50th, and 95th percentiles of the posterior samples, giving a 90 percent credible interval. The second expression estimates the posterior probability that the proportion of water exceeds 0.5, a simple probability statement that is natural in the Bayesian framework.',
  '3.3':
    'We generate simulated future observations by first drawing a proportion from the posterior and then drawing 9 globe tosses with that proportion. The table shows the relative frequency of each possible count. This is a posterior predictive check that compares the model to the observed data.',
  '4.1':
    'This code demonstrates the central limit theorem. We draw 10,000 samples, each consisting of 16 independent uniform random variables centered at zero. The histogram of the sums is approximately normal, showing why the Gaussian distribution appears so often in nature.',
  '4.2':
    'This comment block shows the standard model notation. The first line says that each observation is normally distributed around its expected value with a common standard deviation. The second line says that the expected value is a linear function of the predictor. This separation is the foundation of generalized linear models.',
  '4.3':
    'We generate 10,000 heights from a normal distribution with a mean of 178 cm and a standard deviation of 20 cm. The sample mean and standard deviation should be close to these values. This synthetic exercise helps us understand the data-generating process before fitting a real model.',
  '4.4':
    'The `quap` function fits a quadratic approximation of the posterior for a linear regression. The model says that expected height is a linear function of weight. The prior for the intercept is centered at 178 cm, the prior for the slope is positive, and the prior for the standard deviation is uniform.',
  '4.5':
    'This model adds quadratic and cubic terms to the linear predictor. The priors allow for moderate curvature. The model can capture nonlinear relationships, but it is important to check whether the additional complexity is justified by the data or by theory.',
  '5.1':
    'The model includes both marriage rate and median age as predictors of divorce rate. The coefficient `bA` tells us the association between age and divorce when marriage rate is held constant, while `bM` tells us the association between marriage rate and divorce when age is held constant. This is multiple regression as a tool for controlling confounders.',
  '5.2':
    'This simpler model includes only median age as a predictor. Comparing it with the full model helps us see whether the relationship between age and divorce is direct or whether it is explained by marriage rate. This is a key step in understanding masked relationships.',
  '5.3':
    'The correlation matrix shows how strongly the predictors are related. If marriage rate and median age are highly correlated, the coefficients in the multiple regression will be estimated with large uncertainty. This is the practical signature of multicollinearity.',
  '5.4':
    'This model uses an index variable for sex. The parameter `a` is a vector with one value for each sex. The prior applies to all values. This is more natural than dummy coding and extends directly to multilevel models.',
  '5.5':
    'The `lm` function fits an ordinary least squares regression. The output shows the estimated coefficients, their standard errors, and the proportion of variance explained. Comparing this with the Bayesian equivalent highlights the differences between frequentist and Bayesian approaches.',
  '6.1':
    'This code creates a dataset with 20 observations and 19 predictors. With more parameters than observations, ordinary regression can fit the data perfectly but will generalize poorly. The example illustrates why overfitting is a fundamental concern in model building.',
  '6.2':
    'The entropy formula measures the uncertainty of a discrete distribution. The probabilities 0.7, 0.2, and 0.1 correspond to three outcomes. The entropy is the average log-probability, and it is maximized when all outcomes are equally likely.',
  '6.3':
    'This model uses normal priors for the intercept and slope, which act as regularizers. The priors shrink the estimates toward zero, reducing the risk of overfitting. This is the simplest example of how Bayesian priors serve as regularization.',
  '6.4':
    'The `waic` function compares several fitted models by estimating their expected out-of-sample prediction accuracy. The model with the lowest WAIC is preferred, and differences larger than about 4 points are usually meaningful. The penalty term accounts for the effective number of parameters.',
  '6.5':
    'The `compare` function reports the differences in WAIC relative to the best model. It also shows the Akaike weights, which can be used for model averaging. Model averaging produces predictions that combine the strengths of multiple models.',
  '7.1':
    'This model includes main effects for `x` and `z` plus their product. The coefficient `bxz` measures how the effect of `x` changes with `z`. If `bxz` is positive, the slope of `x` increases as `z` increases.',
  '7.2':
    'The `coef` function extracts the posterior means of the parameters. The symmetry of the interaction means that the effect of `x` depends on `z` in the same way that the effect of `z` depends on `x`. The product term `bxz` is the same regardless of which variable we consider the moderator.',
  '7.3':
    'This plot uses color to distinguish observations above and below the median of `z`. If the relationship between `x` and `y` differs by color, it suggests an interaction. Visualizing interactions is essential because coefficients alone can be hard to interpret.',
  '7.4':
    'The `lm` formula `y ~ x * z` automatically includes the main effects and the interaction. This is equivalent to `y ~ x + z + x:z`. The output shows the coefficients for all three terms.',
  '8.1':
    'This code implements a simple random walk. The current state proposes to move up or down by one, and the move is accepted if it stays within the bounds 1 to 10. This is a toy version of the Metropolis algorithm, which is the basis of MCMC.',
  '8.2':
    'We generate 10,000 draws from a normal distribution to represent samples from a posterior. The histogram visualizes the distribution. In real MCMC, the samples are correlated, but the same principle applies: summaries can be computed from the sample.',
  '8.3':
    'The `map2stan` function translates the model formula into Stan code and samples with Hamiltonian Monte Carlo. The `warmup` iterations are used to adapt the sampler, and the `iter` iterations are used for inference. Four chains allow us to check convergence with R-hat.',
  '8.4':
    'The `precis` function summarizes the posterior samples. The `depth` argument controls the level of detail. R-hat values near 1 and large effective sample sizes are signs of a well-mixed chain. High R-hat or low n_eff indicate convergence problems.',
  '9.1':
    'This code computes the maximum entropy distribution for a non-negative variable with a fixed mean. The probabilities decrease exponentially with the value. The maximum entropy principle gives us the least informative distribution consistent with the constraint.',
  '9.2':
    'The `glm` function fits a Poisson regression with a log link. The output shows the estimated coefficients on the log scale. Exponentiating them gives multiplicative effects on the expected count.',
  '9.3':
    'We compute a beta prior centered at 0.5 with moderate spread. A beta distribution with shape parameters 2 and 2 is the maximum entropy prior for a proportion when we know the mean and have some information about the variance.',
  '10.1':
    'The model predicts the probability of pulling the left lever as a function of whether the prosocial option is on the left. The logit link maps the linear predictor to the unit interval, and the binomial likelihood handles the binary outcome. The coefficient `bp` is the log-odds difference.',
  '10.2':
    'This Poisson regression models the number of tools in a society as a function of log population and contact rate. The log link ensures that the expected count is positive. The coefficients are interpreted as log rate ratios.',
  '10.3':
    'This negative binomial regression relaxes the Poisson assumption that the mean equals the variance. The `size` parameter controls the dispersion: larger values are closer to Poisson, smaller values allow more overdispersion.',
  '11.1':
    'The ordered categorical model uses a cumulative logit link. The linear predictor `phi` is shifted by the action, intention, and contact variables. The `cutpoints` parameters determine the boundaries between response categories.',
  '11.2':
    'The zero-inflated Poisson model has two linear predictors. One predicts the probability of an extra zero process, and the other predicts the mean of the Poisson count process. This allows the model to handle excess zeros.',
  '11.3':
    'The beta-binomial model adds a dispersion parameter `theta` to the binomial. When `theta` is large, the model is close to binomial. When `theta` is small, it allows extra-binomial variation. This is useful for clustered binary data.',
  '12.1':
    'The model includes a population-level intercept `a` and a tank-level deviation `g_tank`. Each tank has its own intercept, but all deviations are drawn from the same normal distribution with standard deviation `sigma_tank`. This produces partial pooling.',
  '12.2':
    'The `coef` function shows the estimated tank effects. Partial pooling shrinks the estimates toward the population mean, especially for tanks with few observations. Comparing these estimates to no-pooling estimates illustrates the benefit of multilevel modeling.',
  '12.3':
    'This model has two crossed random effects: actor and block. Each actor and each block has its own intercept, and both are drawn from normal distributions. This structure handles multiple sources of clustering without overfitting.',
  '12.4':
    'We extract posterior samples and compute the predicted survival probability for each tank. The plot shows the posterior mean for each tank. These predictions account for uncertainty in both the population intercept and the tank deviations.',
  '13.1':
    'This varying slopes model estimates a separate intercept and slope for each cafe. The `dmvnorm2` distribution models the covariance between intercepts and slopes. The correlation matrix `Rho` is given a regularizing LKJ prior.',
  '13.2':
    'This model estimates department-specific intercepts and slopes for the effect of gender on admission. The covariance structure allows the model to share information across departments. It can reveal whether the aggregate gender effect is reversed within departments.',
  '13.3':
    'This model includes treatment effects plus actor and block random effects. The treatment coefficients vary by treatment level, while the actor and block effects account for repeated measures. This is a crossed random effects design.',
  '13.4':
    'This code computes the squared exponential covariance matrix for a Gaussian process. The distance matrix `D` measures how far apart observations are. The covariance decreases as the distance increases, controlled by the length scale `ell`.',
  '14.1':
    'This model treats the true predictor values as latent variables. The observed values are modeled as noisy measurements around the true values. The regression is then on the true values, and the uncertainty in measurement is propagated into the posterior.',
  '14.2':
    'This model imputes missing predictor values by treating them as parameters. The imputed values are drawn from a distribution centered on the observed values with standard deviation `x_sd`. The uncertainty in the imputed values affects the posterior for the slope.',
}

function generateMdx(
  chapter: Chapter,
  section: Section,
  prev: Section | null,
  next: Section | null,
  locale: 'en' | 'es' = 'en'
): string {
  const descriptions =
    locale === 'es' ? sectionDescriptionsEs : sectionDescriptionsEn
  const fallbackText =
    locale === 'es'
      ? 'El contenido de esta sección estará disponible próximamente.'
      : 'Content for this section will be available soon.'
  const rethinkingText =
    locale === 'es'
      ? 'Cada capítulo de este libro enseña tanto cómo hacer algo como por qué importa. El "por qué" es tan importante como el "cómo", porque los modelos estadísticos son gólems — hacen lo que se les dice, pero no pueden juzgar si sus instrucciones son sabias.'
      : 'Every chapter in this book teaches both how to do something and why it matters. The "why" is just as important as the "how", because statistical models are golems — they do what they are told, but they cannot judge whether their instructions are wise.'
  const parts: string[] = []
  parts.push(`## ${section.section} ${section.title}`)
  parts.push('')

  const description = descriptions[section.section]
  if (description) {
    parts.push(description)
    parts.push('')
  } else {
    parts.push(fallbackText)
    parts.push('')
  }

  const formula = mathFormulas[section.section]
  if (formula) {
    parts.push('<MathBlock>')
    parts.push('')
    parts.push(formula)
    parts.push('')
    parts.push('</MathBlock>')
    parts.push('')
  }

  const theory = theoryBlocks[section.section]
  if (theory) {
    parts.push('### Core idea')
    parts.push('')
    parts.push(theory)
    parts.push('')
  }

  const code = exampleCodeBlocks[section.section]
  if (code) {
    parts.push('### R example')
    parts.push('')
    parts.push(
      `<CodeRunner code={\`${code}\`} caption="R code ${section.section}" />`
    )
    parts.push('')
  }

  const explanation = explanationBlocks[section.section]
  if (explanation) {
    parts.push('### What the code does')
    parts.push('')
    parts.push(explanation)
    parts.push('')
  }

  if (section.section.endsWith('.4') || section.section.endsWith('.5')) {
    if (section.title.toLowerCase().includes('summary')) {
      parts.push('<Rethinking>')
      parts.push('')
      parts.push(rethinkingText)
      parts.push('')
      parts.push('</Rethinking>')
      parts.push('')
    }
  }

  return parts.join('\n')
}

function main() {
  console.log('📝 Generating MDX files for all sections...')

  const chapters: Chapter[] = JSON.parse(
    fs.readFileSync(CHAPTERS_JSON, 'utf-8')
  )

  const allSections: { chapter: Chapter; section: Section }[] = []
  for (const ch of chapters) {
    for (const sec of ch.sections) {
      allSections.push({ chapter: ch, section: sec })
    }
  }

  let generated = 0
  for (let i = 0; i < allSections.length; i++) {
    const { chapter, section } = allSections[i]
    const prev = i > 0 ? allSections[i - 1].section : null
    const next = i < allSections.length - 1 ? allSections[i + 1].section : null

    const mdx = generateMdx(chapter, section, prev, next, 'en')

    const [chapterSlug, sectionSlug] = section.slug.split('/')
    const outputDir = path.join(OUTPUT_BASE, chapterSlug, sectionSlug)
    const outputFile = path.join(outputDir, 'page.mdx')

    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true })
    }

    fs.writeFileSync(outputFile, mdx, 'utf-8')
    generated++
  }

  console.log(`   ✅ Generated ${generated} MDX files`)
  console.log(`   📁 Output: ${OUTPUT_BASE}`)
  console.log('   Done!')
}

main()
