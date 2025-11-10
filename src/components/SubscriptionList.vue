<template>
  <div class="app">
    <Navbar />
    <div class="container py-5">
      <div class="card shadow-sm bg-white rounded">
        <h3 class="text-center mb-4">Your Subscriptions</h3>

        <div class="table-responsive">
          <table class="table table-hover align-middle mb-0">
            <thead class="table-header">
              <tr>
                <th>Subscription</th>
                <th class="d-none d-sm-table-cell">Description</th>
                <th>Amount</th>
                <th>Frequency</th>
                <th>Date Started</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="subscription in Subscriptions" :key="subscription.key">
                <td>{{ subscription.name }}</td>
                <td class="d-none d-sm-table-cell">{{ subscription.description }}</td>
                <td>${{ subscription.amount }}</td>
                <td>{{ subscription.frequency }}</td>
                <td>{{ subscription.dateStarted || "—" }}</td>
                <td>
                  <router-link
                    :to="{ name: 'edit', params: { id: subscription.key } }"
                    class="btn btn-outline-primary btn-sm me-1"
                  >
                    Edit
                  </router-link>
                  <button
                    @click.prevent="deleteSubscription(subscription.key)"
                    class="btn btn-outline-danger btn-sm"
                  >
                    Delete
                  </button>
                </td>
              </tr>
              <tr v-if="Subscriptions.length === 0">
                <td colspan="6" class="text-center text-muted py-3">
                  No subscriptions found.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div class="text-center mt-4">
          <button class="add-btn" @click="createSubscription">
            + Add New Subscription
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Navbar from "./Navbar.vue";
import db from "../firebaseDb";
import { collection, onSnapshot, doc, deleteDoc, query, where } from "firebase/firestore";

const subsCollectionRef = collection(db, "subscriptions");

export default {
  name: "List-vue",
  components: {
    Navbar,
  },
  data() {
    return {
      Subscriptions: [],
      user: "",
    };
  },
  async created() {
    this.user = JSON.parse(localStorage.getItem("log_user"));
    const q = query(subsCollectionRef, where("username", "==", this.user));
    onSnapshot(q, (snapshot) => {
      this.Subscriptions = [];
      snapshot.forEach((doc) => {
        if (doc.data().name) {
          this.Subscriptions.push({
            key: doc.id,
            name: doc.data().name,
            description: doc.data().description,
            amount: doc.data().amount,
            frequency: doc.data().frequency,
            username: doc.data().username,
            dateStarted: doc.data().dateStarted,
          });
        }
      });
    });
  },
  methods: {
    deleteSubscription(id) {
      if (window.confirm("Do you really want to delete?")) {
        deleteDoc(doc(subsCollectionRef, id)).catch((error) => {
          console.error(error);
        });
      }
    },
    createSubscription() {
      this.$router.push("/create");
    },
  },
};
</script>

<style lang="scss">
body {
  font-family: "Poppins", sans-serif;
  background-color: #f6f8fa;
}

.container {
  max-width: 1100px;
}

.card {
  border: none;
  border-radius: 12px;
  padding: 30px;
  margin: 0 auto;
}

.table-header {
  background-color: #42b883;
  color: #ffffff;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-size: 14px;
}

.table td,
.table th {
  padding: 14px 18px;
  text-align: center;
  vertical-align: middle;
  border-bottom: 1px solid #e5e5e5;
}

.table tr:hover {
  background-color: #f8f9fa;
}

h3 {
  color: #2c3d4e;
  font-weight: 600;
}

.add-btn {
  background-color: #42b883;
  color: #fff;
  font-weight: 500;
  border: none;
  border-radius: 8px;
  padding: 12px 24px;
  transition: background 0.2s ease;
}

.add-btn:hover {
  background-color: #369f6e;
}

.btn-outline-primary {
  color: #007bff;
  border-color: #007bff;
}

.btn-outline-primary:hover {
  background-color: #007bff;
  color: #fff;
}

.btn-outline-danger {
  color: #dc3545;
  border-color: #dc3545;
}

.btn-outline-danger:hover {
  background-color: #dc3545;
  color: #fff;
}
</style>