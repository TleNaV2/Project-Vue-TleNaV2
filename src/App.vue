```vue
<template>
  <div id="app">

    <nav class="navbar navbar-expand-lg fixed-top" style="background-color:#f07a4b;">
      <div class="container">

        <router-link class="navbar-brand" to="/">Shop DD</router-link>

        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav me-auto">
            <li class="nav-item">
              <router-link class="nav-link" to="/">Home</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/product_api">product_api</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/product_list">product_list</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/gold">gold</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/contact">Contact</router-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <router-view/>
  </div>

</template>

<style>
body{
  padding-top:80px;
}

#app {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  text-align: center;
  color: #2c3e50;
}

nav a {
  font-weight: bold;
  color: #2c3e50;
}

nav a.router-link-exact-active {
  color: #42b983;
}
</style>
```
