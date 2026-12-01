import DeliveryRepository from "../repositories/delivery.repository.js";

class DeliveryService {
  constructor() {
    this.deliveryRepository = new DeliveryRepository();
  }

  async getAll(page = 1, limit = 10) {
    return await this.deliveryRepository.getAll(page, limit);
  }

  async create(data) {
    return await this.deliveryRepository.create(data);
  }
}

export default DeliveryService;
