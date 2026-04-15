export interface OrderDto {
status: 'OPEN' | 'CLOSED';
courierId: number;
customerName: string;
customerPhone: string;
comment?: string;
}