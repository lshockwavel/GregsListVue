import { House } from "@/models/House.js";
import { api } from "./AxiosService.js"
import { AppState } from "@/AppState.js";



class HousesService {

    async deleteHouse(houseId) {
        const response = await api.delete(`api/houses/${houseId}`);
        console.log("💣 🏠", response.data)

        const indexToRemove = AppState.houses.findIndex(house => house.id == houseId);
        AppState.houses.splice(indexToRemove, 1)
    }

    async createHouse(houseData) {
        const response = await api.post('api/houses', houseData);
        console.log("📤 🏠", response.data);

        const createdHouse = new House(response.data);
        AppState.houses.push(createdHouse);
    }

    async updateHouse(houseData) {
        const houseId = houseData.id;
        const response = await api.put(`api/houses/${houseId}`, houseData);
        console.log("🏗️🏠", response.data)

        const index = AppState.houses.findIndex(h => h.id === houseId);
        AppState.houses[index] = new House(response.data);
    }

    async getHouses() {
        const response = await api.get('api/houses');
        console.log('🏠🏘️', response.data);

        const houses = response.data.map(houseData => new House(houseData));
        AppState.houses = houses;
    }

    async getHouseById(houseId) {
        AppState.activeHouse = null;
        if(houseId == null || !houseId)
        {
            console.log("house ID is empty")
            return;
        }
        const response = await api.get(`api/houses/${houseId}`);
        console.log("🔎🛖", response.data)
        AppState.activeHouse = response.data
    }

    setHouseToEdit(houseToEdit) {
        AppState.activeHouse = houseToEdit;
    }
}

export const housesService = new HousesService()