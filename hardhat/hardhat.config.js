require('@nomicfoundation/hardhat-toolbox');

module.exports = {
  solidity: "0.8.24",
  networks: {
    ritual: {
      url: "https://ritual.net",
      accounts: ["0x55fb48373eb446b6fa46ee67a8d926f4322d28f841bc48a35714300ed007259c"]
    }
  }
};
