<script setup lang="ts">
import { computed } from "vue";
import { useAuth } from "@/composables/useAuth";
import { LogOut } from "lucide-vue-next";

const { usuario, logout } = useAuth();

const inicialAvatar = computed(() => {
  const nome = usuario?.nome || usuario?.login || "?";
  return nome[0]?.toUpperCase();
});

const nomeExibido = computed(() => usuario?.nome || usuario?.login || "");
</script>

<template>
  <header class="navbar" role="banner">
    <div class="container navbar-inner">
      <RouterLink
        to="/receitas"
        class="logo"
        aria-label="Ir para minhas receitas"
      >
        <span class="logo-icon" aria-hidden="true">✦</span>
        <span class="logo-text">
          <span class="logo-main">Receitas</span>
          <span class="logo-sub">da Casa</span>
        </span>
      </RouterLink>

      <nav class="nav-links" aria-label="Navegação principal">
        <div class="usuario-menu" aria-label="Menu do usuário">
          <div class="usuario-avatar" aria-hidden="true">
            {{ inicialAvatar }}
          </div>
          <span class="usuario-nome">{{ nomeExibido }}</span>
          <button
            class="btn-sair"
            @click="logout"
            aria-label="Sair da conta"
            title="Sair"
          >
            <LogOut :size="15" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </div>
    <div class="navbar-rule" aria-hidden="true"></div>
  </header>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: rgba(250, 247, 242, 0.96);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--rule);
  height: 66px;
}

.navbar-rule {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(
    to right,
    transparent,
    var(--gold) 30%,
    var(--spice) 60%,
    transparent
  );
  opacity: 0.5;
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 66px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  transition: opacity 0.2s;
}
.logo:hover {
  opacity: 0.8;
}

.logo-icon {
  font-size: 22px;
  color: var(--gold);
  line-height: 1;
  animation: rotate-slow 8s linear infinite;
  display: inline-block;
}

@keyframes rotate-slow {
  to {
    transform: rotate(360deg);
  }
}

.logo-text {
  display: flex;
  flex-direction: column;
  line-height: 1;
  gap: 1px;
}
.logo-main {
  font-family: "Playfair Display", serif;
  font-size: 18px;
  font-weight: 700;
  color: var(--ink);
  letter-spacing: -0.02em;
}
.logo-sub {
  font-size: 10px;
  font-weight: 500;
  color: var(--spice);
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 20px;
}

.nav-link {
  text-decoration: none;
  color: var(--cinza-700);
  font-size: 13.5px;
  font-weight: 500;
  padding: 4px 0;
}
.nav-link-inner {
  position: relative;
}
.nav-link-inner::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 1.5px;
  background: var(--spice);
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.25s ease;
}
.nav-link:hover .nav-link-inner::after,
.nav-link.router-link-active .nav-link-inner::after {
  transform: scaleX(1);
  transform-origin: left;
}
.nav-link.router-link-active {
  color: var(--spice);
}

.btn-nova {
  display: flex;
  align-items: center;
  gap: 6px;
}

.usuario-menu {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-left: 18px;
  border-left: 1px solid var(--rule);
}

.usuario-avatar {
  width: 32px;
  height: 32px;
  background: var(--spice);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
  flex-shrink: 0;
}

.usuario-nome {
  font-size: 13px;
  font-weight: 600;
  color: var(--ink);
  max-width: 120px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.btn-sair {
  width: 30px;
  height: 30px;
  background: transparent;
  border: 1.5px solid var(--rule);
  border-radius: var(--radius-xs);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--ink-60);
  transition: all 0.2s;
  flex-shrink: 0;
}
.btn-sair:hover {
  background: var(--spice-mist);
  border-color: var(--spice);
  color: var(--spice);
}

@media (max-width: 600px) {
  .usuario-nome {
    display: none;
  }
  .btn-nova {
    display: none;
  }
}
</style>
