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
    'Statistical models are like golems — powerful creatures that do exactly what they are told, but without wisdom. This section introduces the analogy and explains why statistical procedures need careful engineering.',
  '1.2':
    'A critique of naive Popperian falsification in science. Hypotheses are not models, and models are not hypotheses. The chapter argues for a more nuanced approach to scientific inference.',
  '1.3':
    'Three tools for better statistical engineering: Bayesian inference, multilevel models, and model comparison via information criteria. These form the foundation of the rest of the book.',
  '1.4':
    'A summary of Chapter 1, recapping the golem analogy and the three tools for golem engineering.',
  '2.1':
    'Bayesian inference as counting paths through a garden of forking data. Each observation eliminates some possibilities, and the posterior is proportional to the number of consistent paths.',
  '2.2':
    'Building a Bayesian model step by step, using the globe-tossing example. From a prior to a posterior through the likelihood.',
  '2.3':
    'The three components of a Bayesian model: the likelihood, the parameters, and the prior. Each plays a distinct role in specifying the model.',
  '2.4':
    'Making the model go — computing the posterior. Three approaches: grid approximation, quadratic approximation, and Markov Chain Monte Carlo.',
  '2.5':
    'A summary of Chapter 2, recapping small worlds (models) and large worlds (reality).',
  '2.6': 'Practice problems for Chapter 2.',
  '3.1':
    'Sampling from a grid-approximate posterior to understand what the posterior distribution represents.',
  '3.2':
    'Using samples to summarize posterior distributions — intervals, point estimates, and posterior predictive checks.',
  '3.3':
    'Using samples to simulate predictions from the posterior, including posterior predictive distributions.',
  '3.4': 'A summary of Chapter 3 on sampling the imaginary.',
  '3.5': 'Practice problems for Chapter 3.',
  '4.1':
    'Why normal distributions are normal — the Gaussian distribution arises naturally from adding together many small independent fluctuations.',
  '4.2':
    'A language for describing models using model formulas, separating the likelihood from the linear model.',
  '4.3':
    'A Gaussian model of height — fitting a simple normal distribution to data using quadratic approximation.',
  '4.4':
    'Adding a predictor variable to the model — from a single-parameter model to a linear regression with a slope.',
  '4.5':
    'Polynomial regression — modeling curved relationships with higher-order terms.',
  '4.6': 'A summary of Chapter 4 on linear models.',
  '4.7': 'Practice problems for Chapter 4.',
  '5.1':
    'Spurious association — when bivariate relationships disappear or reverse when controlling for other variables.',
  '5.2':
    'Masked relationship — when a real association is hidden by another variable.',
  '5.3':
    'When adding variables hurts — multicollinearity and post-treatment bias.',
  '5.4':
    'Categorical variables — handling discrete predictors with dummy variables and index variables.',
  '5.5':
    'Ordinary least squares and the lm function — the frequentist approach and its Bayesian equivalent.',
  '5.6': 'A summary of Chapter 5 on multivariate linear models.',
  '5.7': 'Practice problems for Chapter 5.',
  '6.1':
    'The problem with parameters — more parameters do not always mean better models. Overfitting and underfitting.',
  '6.2':
    'Information theory and model performance — the foundations of information criteria.',
  '6.3':
    'Regularization — using priors to prevent overfitting and improve out-of-sample prediction.',
  '6.4': 'Information criteria — WAIC and PSIS as tools for model comparison.',
  '6.5': 'Using information criteria for model comparison and averaging.',
  '6.6': 'A summary of Chapter 6 on overfitting and information criteria.',
  '6.7': 'Practice problems for Chapter 6.',
  '7.1':
    'Building an interaction — how the effect of one variable depends on the value of another.',
  '7.2':
    'Symmetry of the linear interaction — interactions are symmetric, which has important interpretive consequences.',
  '7.3':
    'Continuous interactions — interactions between continuous variables and their interpretation.',
  '7.4':
    'Interactions in design formulas — specifying interactions in R formula syntax.',
  '7.5': 'A summary of Chapter 7 on interactions.',
  '7.6': 'Practice problems for Chapter 7.',
  '8.1':
    'Good King Markov and his island kingdom — an intuitive introduction to Markov Chain Monte Carlo.',
  '8.2':
    'Markov Chain Monte Carlo — the general algorithm for sampling from posterior distributions.',
  '8.3':
    'Easy HMC using map2stan — Hamiltonian Monte Carlo with the rethinking package.',
  '8.4':
    'Care and feeding of your Markov chain — diagnosing convergence and troubleshooting.',
  '8.5': 'A summary of Chapter 8 on MCMC.',
  '8.6': 'Practice problems for Chapter 8.',
  '9.1':
    'Maximum entropy — the principle that leads to choosing distributions that are least surprising.',
  '9.2':
    'Generalized linear models — extending the linear model to non-Gaussian outcomes.',
  '9.3':
    'Maximum entropy priors — using the maximum entropy principle to choose prior distributions.',
  '9.4': 'A summary of Chapter 9 on big entropy and GLMs.',
  '10.1':
    'Binomial regression — modeling binary and binomial outcomes with logit links.',
  '10.2':
    'Poisson regression — modeling count data with the Poisson distribution.',
  '10.3':
    'Other count regressions — negative binomial, zero-inflated, and hurdle models.',
  '10.4': 'A summary of Chapter 10 on counting and classification.',
  '10.5': 'Practice problems for Chapter 10.',
  '11.1':
    'Ordered categorical outcomes — modeling ordinal data with cumulative link models.',
  '11.2': 'Zero-inflated outcomes — mixture models for data with excess zeros.',
  '11.3':
    'Over-dispersed outcomes — using beta-binomial and gamma-Poisson mixtures.',
  '11.4': 'A summary of Chapter 11 on monsters and mixtures.',
  '11.5': 'Practice problems for Chapter 11.',
  '12.1':
    'Example: Multilevel tadpoles — an introduction to varying intercepts with the tadpole data.',
  '12.2':
    'Varying effects and the underfitting/overfitting trade-off — how partial pooling improves estimates.',
  '12.3': 'More than one type of cluster — crossed and nested random effects.',
  '12.4':
    'Multilevel posterior predictions — generating predictions from multilevel models.',
  '12.5': 'A summary of Chapter 12 on multilevel models.',
  '12.6': 'Practice problems for Chapter 12.',
  '13.1':
    'Varying slopes by construction — extending varying intercepts to varying slopes.',
  '13.2':
    'Example: Admission decisions and gender — a varying slopes model with the UC Berkeley data.',
  '13.3':
    'Example: Cross-classified chimpanzees — varying slopes with multiple clustering factors.',
  '13.4':
    'Continuous categories and the Gaussian process — modeling spatial and temporal correlations.',
  '13.5': 'A summary of Chapter 13 on adventures in covariance.',
  '13.6': 'Practice problems for Chapter 13.',
  '14.1':
    'Measurement error — incorporating uncertainty in predictor variables into the model.',
  '14.2':
    'Missing data — Bayesian imputation of missing values within the model.',
  '14.3': 'A summary of Chapter 14 on missing data and other opportunities.',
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
  '2.1': 'sum(dbinom(6:8, size = 9, prob = 0.5))',
  '2.2':
    'p_grid <- seq(from = 0, to = 1, length.out = 20)\nposterior <- dbinom(6, size = 9, prob = p_grid)\nposterior <- posterior / sum(posterior)',
  '3.1':
    'samples <- sample(p_grid, size = 1e4, replace = TRUE, prob = posterior)',
  '3.2': 'quantile(samples, c(0.05, 0.95))',
  '4.3': 'height <- rnorm(1e4, mean = 178, sd = 20)',
  '4.4':
    'm4.3 <- quap(\n  alist(\n    height ~ dnorm(mu, sigma),\n    mu <- a + b * weight,\n    a ~ dnorm(178, 20),\n    b ~ dlnorm(0, 1),\n    sigma ~ dunif(0, 50)\n  ),\n  data = d\n)',
  '5.1':
    'm5.3 <- quap(\n  alist(\n    divorce ~ dnorm(mu, sigma),\n    mu <- a + bM * marriage_s + bA * median_age_s,\n    a ~ dnorm(0, 0.2),\n    bM ~ dnorm(0, 0.5),\n    bA ~ dnorm(0, 0.5),\n    sigma ~ dexp(1)\n  ),\n  data = d\n)',
  '6.4': 'waic(m6.3, m6.6, m6.7, m6.8)',
  '8.3':
    'm8.1 <- map2stan(\n  alist(\n    height ~ dnorm(mu, sigma),\n    mu <- a + b * weight,\n    a ~ dnorm(178, 100),\n    b ~ dnorm(0, 10),\n    sigma ~ dcauchy(0, 2)\n  ),\n  data = d,\n  warmup = 1000,\n  iter = 4000,\n  chains = 4\n)',
  '10.1':
    'm10.2 <- map2stan(\n  alist(\n    pulled_left ~ dbinom(1, p),\n    logit(p) <- a + bp * prosoc_left,\n    a ~ dnorm(0, 10),\n    bp ~ dnorm(0, 10)\n  ),\n  data = d\n)',
  '12.1':
    'm12.1 <- map2stan(\n  alist(\n    survival ~ dbinom(density, p),\n    logit(p) <- a + g_tank[tank],\n    a ~ dnorm(0, 5),\n    g_tank[tank] ~ dnorm(0, sigma_tank),\n    sigma_tank ~ dcauchy(0, 1)\n  ),\n  data = d\n)',
}

const mathFormulas: Record<string, string> = {
  '2.1': '$$P(H|D) = \\frac{P(D|H) \\cdot P(H)}{P(D)}$$',
  '2.2':
    '$$\\text{posterior} \\propto \\text{likelihood} \\times \\text{prior}$$',
  '3.1':
    '$$\\hat{E}[f(\\theta)] \\approx \\frac{1}{S} \\sum_{s=1}^{S} f(\\theta_s)$$',
  '4.3': '$$h_i \\sim \\text{Normal}(\\mu, \\sigma)$$',
  '4.4':
    '$$\\mu_i = \\alpha + \\beta x_i \\quad \\text{and} \\quad h_i \\sim \\text{Normal}(\\mu_i, \\sigma)$$',
  '5.1': '$$D_i = \\alpha + \\beta_M M_i + \\beta_A A_i + \\epsilon_i$$',
  '6.4': '$$\\text{WAIC} = -2(\\text{lppd} - p_\\text{WAIC})$$',
  '8.2': '$$p(\\theta | D) = \\frac{p(D|\\theta) \\cdot p(\\theta)}{p(D)}$$',
  '8.3':
    '$$p(\\theta | D) \\propto \\prod_{i=1}^{n} p(y_i | \\theta) \\cdot p(\\theta)$$',
  '10.1': '$$\\text{logit}(p_i) = \\alpha + \\beta_p x_i$$',
  '12.1': '$$\\text{logit}(p_{tank}) = \\alpha + \\gamma_{tank}$$',
  '14.2':
    '$$y_i = \\alpha + \\beta x_i^* + \\epsilon_i \\quad \\text{with} \\quad x_i^* \\sim \\text{Normal}(x_i, \\sigma_x)$$',
}

const theoryBlocks: Record<string, string> = {
  '2.1':
    'Bayesian inference begins with counting the ways that data could arise under different hypotheses. The posterior probability of a hypothesis is proportional to the product of the likelihood of the data under that hypothesis and the prior probability of the hypothesis. This is the engine of all Bayesian updating.',
  '2.2':
    'A model is a complete recipe for generating a sample. It specifies the likelihood, the parameters, and the prior. By multiplying likelihood and prior across parameter values, we obtain a posterior distribution that reflects the relative plausibility of each parameter value after seeing the data.',
  '3.1':
    'Once we have a posterior distribution, we can draw samples from it. Each sample is a plausible parameter value. By computing functions of these samples, we can summarize any posterior quantity of interest, such as means, credible intervals, or probabilities.',
  '4.3':
    'The normal distribution is the natural reference distribution for measurements that are the sum of many small independent factors. A Gaussian model of height assumes that individual heights scatter around a mean with a standard deviation, and uses Bayes theorem to infer the parameters.',
  '4.4':
    'A linear regression adds a predictor variable to the mean. The model says that the expected value of the outcome is a linear function of the predictor, while the observed values scatter around that expectation with a residual standard deviation.',
  '5.1':
    'Multiple regression allows us to estimate the association between two variables while controlling for others. The coefficient of a predictor tells us how the outcome changes when that predictor changes, holding the other predictors constant.',
  '6.4':
    'Information criteria such as WAIC estimate the expected log-pointwise-predictive-density of a model. Lower WAIC values indicate better out-of-sample prediction. They penalize overfitting by estimating the effective number of parameters.',
  '8.2':
    'MCMC is a family of algorithms that draws samples from a posterior distribution by constructing a Markov chain whose stationary distribution is the target posterior. The samples are correlated, but under regularity conditions they converge to the posterior.',
  '8.3':
    'Hamiltonian Monte Carlo uses the gradient of the log-posterior to propose distant states with high acceptance probability. It is much more efficient than random-walk Metropolis in high-dimensional models.',
  '10.1':
    'Binomial regression extends the linear model to binary and count outcomes. A logit link transforms the linear predictor into a probability, ensuring that predicted probabilities lie between 0 and 1.',
  '12.1':
    'Multilevel models add parameters for each group in the data. The group-level parameters are shrunk toward the population mean, trading off underfitting and overfitting through partial pooling.',
  '14.2':
    'Bayesian models can impute missing values inside the model by treating them as additional parameters. The uncertainty about the missing values propagates naturally into the posterior distribution of the parameters of interest.',
}

const explanationBlocks: Record<string, string> = {
  '2.1':
    'The `dbinom` function computes the binomial probability of observing a given number of successes. Summing the probabilities for 6, 7, and 8 successes out of 9 trials gives the probability of observing at least six water counts in the globe-tossing example.',
  '2.2':
    'We build a grid of possible values for the proportion of water. For each value we compute the binomial likelihood, multiply by the prior, and normalize so the total probability mass equals one. The result is the posterior distribution over the proportion.',
  '3.1':
    'The `sample` function draws parameter values from the grid with probabilities proportional to the posterior. With enough samples, the histogram of the samples approximates the posterior distribution, and summaries such as quantiles are straightforward.',
  '4.3':
    'We simulate heights from a normal distribution with a mean of 178 cm and a standard deviation of 20 cm. This synthetic dataset lets us see how the data are generated before we fit a real model.',
  '4.4':
    'The `quap` function fits a quadratic approximation of the posterior. The model says that expected height is a linear function of weight, with priors for the intercept, slope, and residual standard deviation.',
  '5.1':
    'The model includes both marriage rate and median age as predictors of divorce rate. The coefficient `bA` tells us the association between age and divorce when marriage rate is held constant, while `bM` tells us the association between marriage rate and divorce when age is held constant.',
  '6.4':
    'The `waic` function compares several fitted models by estimating their expected out-of-sample prediction accuracy. The model with the lowest WAIC is preferred, and differences larger than about 4 points are usually meaningful.',
  '8.2':
    'This is the formal Bayes theorem. The posterior probability of parameters given data is proportional to the likelihood of the data given the parameters times the prior probability of the parameters. The denominator is the marginal likelihood, which normalizes the posterior.',
  '8.3':
    'The `map2stan` function translates a model formula into a Stan model and samples with Hamiltonian Monte Carlo. The `warmup` iterations are used to tune the sampler, and the `iter` iterations are used to approximate the posterior.',
  '10.1':
    'The model predicts the probability of pulling the left lever as a function of whether the prosocial option is on the left. The logit link maps the linear predictor to the unit interval, and the binomial likelihood handles the binary outcome.',
  '12.1':
    'The model includes a population-level intercept `a` and a tank-level deviation `g_tank`. Each tank has its own intercept, but all deviations are drawn from the same normal distribution, which produces partial pooling.',
  '14.2':
    'Instead of discarding rows with missing predictor values, the model treats the true values as latent variables. Each missing value is drawn from a distribution centered on the observed value, and the uncertainty flows through the rest of the model.',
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
