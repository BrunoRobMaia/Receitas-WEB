<script setup lang="ts">
defineProps<{
  titulo: string;
  subtitulo: string;
  textoDeco?: string;
  img?: string;
}>();
</script>

<template>
  <div class="auth-page">
    <div class="auth-deco" aria-hidden="true">
      <div class="deco-content">
        <div class="deco-titulo-slot">
          <slot name="deco-titulo" />
          <img src="../assets/logo.png" class="deco-image" />
        </div>
        <p class="deco-text">
          {{
            textoDeco ??
            "Guarde, organize e compartilhe as receitas que fazem parte da sua história."
          }}
        </p>
        <div class="deco-rule"></div>
        <div class="deco-tags">
          <span>Sopas</span><span>Bolos</span><span>Massas</span>
          <span>Risotos</span><span>Sobremesas</span><span>Saladas</span>
        </div>
      </div>
      <div class="deco-pattern"></div>
    </div>

    <div class="auth-panel">
      <div class="auth-card">
        <div class="auth-header">
          <div class="auth-logo">
            <span class="logo-wordmark">Receitas da Casa</span>
          </div>
          <h1 class="auth-title">{{ titulo }}</h1>
          <p class="auth-subtitle">{{ subtitulo }}</p>
        </div>

        <slot />

        <p class="auth-footer">
          <slot name="footer" />
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.auth-deco {
  position: relative;
  background: var(--spice);
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px;
}

.deco-pattern {
  position: absolute;
  inset: 0;
  opacity: 0.07;
  background-image: repeating-linear-gradient(
    45deg,
    white 0,
    white 1px,
    transparent 0,
    transparent 50%
  );
  background-size: 24px 24px;
}

.deco-content {
  position: relative;
  z-index: 1;
  max-width: 340px;
}

.deco-text {
  color: rgba(255, 255, 255, 0.72);
  font-size: 15px;
  line-height: 1.7;
  margin-bottom: 32px;
}

.deco-rule {
  height: 1px;
  background: linear-gradient(to right, var(--gold), transparent);
  margin-bottom: 28px;
}

.deco-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.deco-tags span {
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  font-size: 12px;
  font-weight: 500;
  padding: 4px 12px;
  border-radius: 20px;
  backdrop-filter: blur(4px);
}

.auth-panel {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--parchment);
  padding: 40px 32px;
}

.auth-card {
  width: 100%;
  max-width: 400px;
}

.auth-header {
  margin-bottom: 36px;
}

.auth-logo {
  margin-bottom: 28px;
}
.logo-wordmark {
  font-family: "Playfair Display", serif;
  font-size: 24px;
  font-weight: 700;
  color: var(--ink);
  letter-spacing: -0.01em;
}

.auth-title {
  font-family: "Playfair Display", serif;
  font-size: 30px;
  font-weight: 700;
  color: var(--ink);
  margin-bottom: 6px;
}

.auth-subtitle {
  color: var(--ink-60);
  font-size: 14px;
}

.auth-footer {
  text-align: center;
  margin-top: 28px;
  font-size: 14px;
  color: var(--ink-60);
}

:deep(.auth-footer a) {
  color: var(--spice);
  font-weight: 600;
  text-decoration: none;
  transition: color 0.2s;
}
:deep(.auth-footer a:hover) {
  color: var(--spice-dark);
  text-decoration: underline;
}

:deep(.auth-form) {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

:deep(.input-wrap) {
  position: relative;
}

.deco-image {
  width: 100%;
  max-width: 40%;
  color: white;
  height: auto;
  display: block;
  object-fit: cover;
  filter: invert(1);
}

.deco-titulo-slot {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 28px;
  color: white;
}
:deep(.input-icon) {
  position: absolute;
  left: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--ink-30);
  pointer-events: none;
}

:deep(.form-control.has-icon) {
  padding-left: 42px;
}
:deep(.form-control.has-action) {
  padding-right: 42px;
}

:deep(.input-action) {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  cursor: pointer;
  color: var(--ink-30);
  padding: 4px;
  display: flex;
  align-items: center;
  transition: color 0.2s;
}
:deep(.input-action:hover) {
  color: var(--spice);
}

:deep(.btn-spinner) {
  animation: spin 0.75s linear infinite;
  flex-shrink: 0;
}
:deep(.btn-block) {
  width: 100%;
  justify-content: center;
}

:deep(.label-opcional) {
  font-size: 12px;
  font-weight: 400;
  color: var(--ink-30);
}

:deep(.erro-slide-enter-active),
:deep(.erro-slide-leave-active) {
  transition: all 0.25s ease;
}
:deep(.erro-slide-enter-from),
:deep(.erro-slide-leave-to) {
  opacity: 0;
  transform: translateY(-6px);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 700px) {
  .auth-page {
    grid-template-columns: 1fr;
  }
  .auth-deco {
    display: none;
  }
}
</style>
