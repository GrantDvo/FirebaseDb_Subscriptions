<template>
    <nav class="navbar navbar-expand-lg navbar-custom">
        <span class="navbar-brand">Subscriptions</span>
        <ul class="nav justify-content-center">
            <li class="nav-item active" v-if="loggedIn === 'false'">
                <a class="nav-link" @click="register">Register</a>
            </li>
            <li class="nav-item" v-if="loggedIn === 'true'">
                <a class="nav-link" @click="logout">Logout</a>
            </li>
        </ul>
    </nav>
</template>

<script>
import { getAuth } from "firebase/auth";
import auth from '../firebaseDb'

export default {
    name: 'Navbar',
    data() {
        return {
            loggedIn: 'false',
        }
    },
    beforeCreate() {
        auth = getAuth();
        if (auth.currentUser) {
            this.loggedIn = 'true';
        } else {
            this.loggedIn = 'false';
        }
    },
    updated() {
        auth = getAuth();
        if (auth.currentUser) {
            this.loggedIn = 'true';
        } else {
            this.loggedIn = 'false';
        }
    },
    mounted() {
        auth = getAuth();
        if (auth.currentUser) {
            this.loggedIn = 'true';
        } else {
            this.loggedIn = 'false';
        }
    },
    methods: {
        logout() {
            auth = getAuth();
            auth.signOut().then(() => {
                this.loggedIn = 'false';
                //localStorage.removeItem("log_user");
                this.$router.push('/');
            })
            .catch(error => {
                alert(error.message);
                this.$router.push('/');
            });
        },
        register() {
            this.$router.push('/register')
        },
    },
}
</script>

<style lang="scss">
.navbar {
  background-color: #42B883;
  color: #fff;
  padding: 0.8em 1.2em;
  border-radius: 8px;
  margin-bottom: 25px;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.navbar-brand {
  font-size: 1.5rem;
  font-weight: 600;
  color: #fff;
}

a.nav-link {
  color: #fff;
  transition: all 0.2s;
  cursor: pointer;
}

a.nav-link:hover {
  color: #2c3e50;
  text-decoration: underline;
}
</style>
