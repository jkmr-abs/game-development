# Deep Learning: A Crash Course (2018) | SIGGRAPH Courses

- **Video:** [https://www.youtube.com/watch?v=r0Ogt-q956I](https://www.youtube.com/watch?v=r0Ogt-q956I)
- **Playlist #:** 28
- **Duration:** 3:33:02
- **Category:** Programming
- **Transcript:** [028_Deep-Learning-A-Crash-Course-2018-SIGGRAPH-Courses_r0Ogt-q956I.txt](../playlist%20transcript%20text/028_Deep-Learning-A-Crash-Course-2018-SIGGRAPH-Courses_r0Ogt-q956I.txt)

## TL;DR

Andrew Glassner's SIGGRAPH 2018 crash course on deep learning, covering core concepts, neural network training, convolution, autoencoders, GANs, and ethics, with no math or code.

## Overview

Presenter Andrew Glassner gives a fast, concept-focused introduction to deep learning, positioning it as an approach within machine learning and artificial intelligence. He walks through the three learning types (unsupervised, reinforcement, supervised), the training loop with train/validation/test splits, neurons, layers, activation functions, softmax, gradient descent, and backpropagation. The talk then moves to overfitting, regularization with dropout, convolutional networks (including VGG-16 and MNIST), adversarial examples, autoencoders, reinforcement learning with Q-learning, GANs, deep dreaming, neural style transfer, and an ethics warning about biased training data.

## Key Points

- Deep learning is a class of machine learning algorithms, which sits inside AI; it is an approach, not a single technique.
- Learning types: unsupervised (unlabeled, e.g. clustering pottery shards), reinforcement (learning by trial and reward, e.g. the Flippers game and Go), and supervised (labeled data, the focus of the talk).
- Training uses an 80/20 train/test split (plus a validation set in later sections); the test set is used only once at the end, and each pass through the training data is an epoch.
- The MNIST digit example: an expert-system approach failed, while a simple fully connected network initially sat at about 10% (random chance) until it was fixed, reaching roughly 99% accuracy.
- Artificial neurons are weighted sums passed through an activation function; ReLU is the most common today, with sigmoid and tanh as older options; softmax turns final outputs into probabilities.
- Training minimizes error via gradient descent with a learning rate, using backpropagation to push gradients backward through layers; momentum and decaying learning rates help avoid flat spots and oscillation.
- Overfitting shows up when validation error rises while training error falls (the poodle/couch example); dropout is a regularization method that temporarily disconnects random neurons each epoch.
- Convolutional networks apply shared filters over images, building a hierarchy from edges to eyes and noses; VGG-16 with about 145,000 weights is an example, and convolution-based networks reached about 99% on MNIST.
- Adversarial examples show that small pixel changes can make a network confidently misclassify images, and autoencoders compress data through a bottleneck of latent variables for denoising and generation.
- The talk covers Q-learning, GANs (generator vs. discriminator), deep dreaming and neural style transfer via gradient ascent on VGG features, and ends with an ethics warning about the COMPAS recidivism system: bias in, bias out.

## Takeaways

- Start with a baseline model and experiment: learning rate, layers, neuron counts, and dropout are usually tuned by trial and error.
- Keep a validation set for ongoing evaluation and reserve the test set for one final check to avoid misleading results.
- Watch for overfitting by monitoring validation error; regularize with dropout or stop training when validation error rises.
- Preprocess training data to match deployment data in structure and form, and augment limited datasets with flips, shifts, and zooms.
- Audit training data for bias, since networks reproduce the patterns in what they are trained on.
