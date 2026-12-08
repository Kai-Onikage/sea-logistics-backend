import { OrderItem } from 'orm/entities/logistics/OrderItem';

export class OrderItemResponseDTO {
  id: number;
  cargoName: string;
  cargoType: string;
  voyageId: number;
  departureDate: string;
  arrivalDate: string;
  weight: number;
  volume: number;
  cost: number;

  constructor(item: OrderItem) {
    this.id = item.orderItemNumber;
    this.cargoName = item.cargo.cargoName;
    this.cargoType = item.cargo.cargoType.cargoTypeName;
    this.voyageId = item.voyage.voyageNumber;
    this.departureDate = item.voyage.voyageDepartureDate;
    this.arrivalDate = item.voyage.voyageArrivalDate;
    // PostgreSQL returns numeric columns as strings, the API returns numbers
    this.weight = Number(item.itemWeight);
    this.volume = Number(item.itemVolume);
    this.cost = Number(item.itemCost);
  }
}
