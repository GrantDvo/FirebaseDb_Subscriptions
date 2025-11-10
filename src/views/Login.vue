<template>
  <div class="app">
    <Navbar />
    <div class="container d-flex justify-content-center align-items-center min-vh-100 py-5">
      <div class="card p-5 shadow-sm bg-white rounded form-card">
        <h2 class="text-center mb-4">Login</h2>

        <form @submit.prevent="login">
          <div class="form-group mb-3">
            <label for="email" class="form-label fw-semibold">Email</label>
            <input
              type="email"
              id="email"
              class="form-control"
              placeholder="Enter your email..."
              v-model="email"
              required
            />
          </div>

          <div class="form-group mb-4">
            <label for="pw" class="form-label fw-semibold">Password</label>
            <input
              id="pw"
              type="password"
              class="form-control"
              placeholder="Enter your password..."
              v-model="password"
              required
            />
          </div>

          <button type="submit" class="btn btn-success w-100 mb-2">Login</button>
          <button type="button" class="btn btn-outline-secondary w-100" @click="goToRegister">
            Create an Account
          </button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import Navbar from "../components/Navbar.vue";

export default {
  name: "Login",
  components: {
    Navbar,
  },
  data() {
    return {
      email: "",
      password: "",
    };
  },
  methods: {
    login() {
      const auth = getAuth();
      signInWithEmailAndPassword(auth, this.email, this.password)
        .then(() => {
          localStorage.setItem("log_user", JSON.stringify(this.email));
          this.$router.push("/subscriptionsList");
        })
        .catch((error) => {
          alert(error.message);
        });
    },
    goToRegister() {
      this.$router.push("/register");
    },
  },
};
</script>

<style lang="scss">
body {
  font-family: "Poppins", sans-serif;
  background-color: #f6f8fa;
}

.form-card {
  width: 100%;
  max-width: 400px;
  border: none;
  margin-top: -60px;
}

h2 {
  color: #2c3d4e;
  font-weight: 600;
}

.btn-success {
  background-color: #42b883;
  border: none;
}

.btn-outline-secondary:hover {
  background-color: #e9ecef;
}

.form-label {
  color: #2c3d4e;
}
</style>