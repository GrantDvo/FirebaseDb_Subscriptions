<template>
  <div class="app">
    <Navbar />
    <div class="container py-5">
      <div class="d-flex justify-content-center align-items-start mt-5">
        <div class="card p-5 shadow-sm bg-white rounded form-card">
          <h3 class="text-center mb-4" v-if="!isUpdate">Add Subscription</h3>
          <h3 class="text-center mb-4" v-else>Edit Subscription</h3>

          <form @submit.prevent="onFormSubmit">
            <div class="form-group mb-3">
              <label>Name</label>
              <input
                type="text"
                class="form-control"
                v-model="subscription.name"
                required
              />
            </div>

            <div class="form-group mb-3">
              <label>Description</label>
              <input
                type="text"
                class="form-control"
                v-model="subscription.description"
                required
              />
            </div>

            <div class="form-group mb-3">
              <label>Amount</label>
              <input
                type="number"
                step="0.01"
                class="form-control"
                v-model="subscription.amount"
                required
              />
            </div>

            <!-- ✅ Date Started Field -->
            <div class="form-group mb-3">
              <label>Date Started</label>
              <input
                type="date"
                class="form-control"
                v-model="subscription.dateStarted"
                required
              />
            </div>

            <div class="form-group mb-4">
              <label>Payment Frequency</label>
              <select
                id="frequency"
                class="form-control"
                v-model="subscription.frequency"
                required
              >
                <option value="weekly">Weekly</option>
                <option value="bimonthly">Bi-monthly</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="biannually">Bi-annually</option>
                <option value="annually">Annually</option>
              </select>
            </div>

            <div class="d-flex justify-content-between">
              <button
                v-if="!isUpdate"
                type="button"
                class="btn btn-success w-50 me-2"
                @click="addSubscription"
              >
                Save
              </button>

              <button
                v-if="isUpdate"
                type="button"
                class="btn btn-success w-50 me-2"
                @click="updateSubscription"
              >
                Update
              </button>

              <button
                type="button"
                class="btn btn-outline-secondary w-50"
                @click="cancelOperation"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import db from "../firebaseDb";
import Navbar from "../components/Navbar.vue";
import { collection, addDoc, updateDoc, doc, getDoc } from "firebase/firestore";

const subsCollectionRef = collection(db, "subscriptions");

export default {
  name: "CreateUpdate",
  components: {
    Navbar,
  },
  data() {
    return {
      subscription: {
        name: "",
        description: "",
        amount: "",
        frequency: "monthly",
        dateStarted: "",
      },
      isUpdate: false,
      user: "",
    };
  },
  created() {
    this.user = JSON.parse(localStorage.getItem("log_user"));
    if (this.$route.params.id) {
      this.isUpdate = true;
      this.getRecord(this.$route.params.id);
    }
  },
  methods: {
    async getRecord(id) {
      let docRef = doc(subsCollectionRef, id);
      try {
        const docSnap = await getDoc(docRef);
        const data = docSnap.data();
        this.subscription = {
          name: data.name,
          description: data.description,
          amount: data.amount,
          frequency: data.frequency,
          username: data.username,
          dateStarted: data.dateStarted || "",
        };
      } catch (error) {
        console.error(error);
      }
    },

    addSubscription() {
      if (!this.subscription.name || !this.subscription.description) {
        alert("Please fill out all required fields.");
        return;
      }

      this.subscription.username = this.user;
      if (!this.subscription.dateStarted) {
        this.subscription.dateStarted = new Date().toISOString().split("T")[0];
      }

      addDoc(subsCollectionRef, this.subscription)
        .then(() => {
          this.$router.push("/subscriptionsList");
        })
        .catch((error) => {
          console.error(error);
          alert("Error saving subscription.");
        });
    },

    updateSubscription() {
      updateDoc(doc(subsCollectionRef, this.$route.params.id), this.subscription)
        .then(() => {
          this.$router.push("/subscriptionsList");
        })
        .catch((error) => {
          console.error(error);
          alert("Error updating subscription.");
        });
    },

    cancelOperation() {
      this.$router.push("/subscriptionsList");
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
  max-width: 800px;
}

.form-card {
  width: 100%;
  border: none;
  max-width: 600px;
}

h3 {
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
</style>