
const USD = new Intl.NumberFormat('en-US');

export class House {
    constructor(data) {
        this.id = data.id;
        this.bathrooms = data.bathrooms || 0.5;
        this.bedrooms = data.bedrooms || 0;
        this.levels = data.levels || 1;
        this.createdAt = new Date(data.createdAt);
        this.updated = new Date(data.updated);
        this.year = data.year;
        this.creatorId = data.creatorId
        this.creator = data.creator || 'Unknown';
        this.price = data.price || 0;
        this.description = data.description || "No Description"
        this.imgUrl = data.imgUrl
    }

    get priceFormat() {
        return USD.format(this.price)
    }
}