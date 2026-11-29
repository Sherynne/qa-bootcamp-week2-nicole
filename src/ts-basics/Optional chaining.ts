
type Customer = {
  birthday?: Date | null;
};

function getCustomer(id: number): Customer | null {
  if (id === 1) {
    return { birthday: new Date('2000-05-15') };
  }

  return null;
}

const customer = getCustomer(1);

console.log(customer?.birthday?.getFullYear());

type Logger = (message: string) => void;

function runLogger(log: Logger | null) {
  log?.('a');
}

runLogger(null);
