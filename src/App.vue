<template>
  <div id="app">
    <nav class="navbar navbar-expand-lg navbar-dark bg-orange fixed-top shadow-sm">
      <div class="container">

        <router-link class="navbar-brand fw-bold" to="/">MyShop</router-link>

        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav">

            <li class="nav-item">
              <router-link class="nav-link" to="/">Home</router-link>
            </li>

            <!-- Customer Dropdown -->
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Customer</a>
              <ul class="dropdown-menu">
                <li>
                  <router-link class="dropdown-item" to="/show_customer">Show Customer</router-link>
                </li>
                <li>
                  <router-link class="dropdown-item" to="/show_employees">Show Employees</router-link>
                </li>
              </ul>
            </li>

            <li class="nav-item">
              <router-link class="nav-link" to="/product_list">Product List</router-link>
            </li>

            <li class="nav-item">
              <router-link class="nav-link" to="/gold">Gold</router-link>
            </li>

            <li class="nav-item">
              <router-link class="nav-link" to="/about">About</router-link>
            </li>

            <li class="nav-item">
              <router-link class="nav-link" to="/contact">Contact</router-link>
            </li>

            <!-- Login Dropdown -->
            <li class="nav-item dropdown">
              <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Login</a>
              <ul class="dropdown-menu">
                <li>
                  <router-link class="dropdown-item" to="/login">Login</router-link>
                </li>
                <li>
                  <router-link class="dropdown-item" to="/register">Register</router-link>
                </li>
              </ul>
            </li>

          </ul>
        </div>
      </div>
    </nav>

    <router-view/>
  </div>
</template>

<style>
body {
  padding-top: 80px;
}

.bg-orange {
  background: linear-gradient(135deg, #f07a4b, #ff9a6c);
}

.dropdown-menu {
  border-radius: 10px;
  transition: 0.3s;
}

.dropdown-item:hover {
  background-color: #42b983;
  color: white;
}

.nav-item.dropdown > a {
  cursor: pointer;
}

.nav-link.router-link-exact-active {
  font-weight: bold;
  color: #42b983 !important;
}

.nav-link:hover,
.dropdown-toggle:hover {
  font-weight: bold;
  color: #42b983 !important;
  transition: all 0.3s ease;
}
</style>