import express from "express";
import bodyParser from "body-parser";

const app = express();
const port = 3000;

app.use(bodyParser.urlencoded({ extended: true }));

const pedidosRouter = express.Router();

let orders = [
  {
    numeroPedido: "v10089015vdb",
    valorTotal: 10000,
    dataCriacao: "2023-07-19T12:24:11.5299601+00:00",
    items: [
      {
        idItem: "2434",
        quantidadeItem: 1,
        valorItem: 1000,
      },
    ],
  },
  {
    numeroPedido: "v10089016vdb",
    valorTotal: 10000,
    dataCriacao: "2023-07-19T12:24:11.5299601+00:00",
    items: [
      {
        idItem: "2435",
        quantidadeItem: 1,
        valorItem: 1000,
      },
    ],
  },
  {
    numeroPedido: "v10089017vdb",
    valorTotal: 10000,
    dataCriacao: "2023-07-19T12:25:11.5299601+00:00",
    items: [
      {
        idItem: "2436",
        quantidadeItem: 1,
        valorItem: 1000,
      },
    ],
  },
  {
    numeroPedido: "v10089018vdb",
    valorTotal: 10000,
    dataCriacao: "2023-07-19T12:26:11.5299601+00:00",
    items: [
      {
        idItem: "2437",
        quantidadeItem: 1,
        valorItem: 1000,
      },
    ],
  },
];

pedidosRouter.get("/:idPedido", (req, res) => {
  const id = req.params.idPedido;
  const pedidoSolic = orders.find(pedido => pedido.numeroPedido === id);
  res.json(pedidoSolic);
});

pedidosRouter.post("/", (req, res) => {
  const { numeroPedido, valorTotal, dataCriacao, items } = req.body;

  const novoPedido = {
    numeroPedido,
    valorTotal,
    dataCriacao: dataCriacao || new Date().toISOString(),
    items: items || [],
  };

  orders.push(novoPedido);

  res.json({
    message: "Pedido criado",
    pedido: novoPedido,
  });
});

pedidosRouter.get("/list", (req, res) => {
  res.status(200).json(orders);
});

pedidosRouter.delete("/:idPedido", (req, res) => {
  const id = req.params.idPedido;
  const pedidoFiltro = orders.filter(pedido => pedido.numeroPedido !== id);
  orders = pedidoFiltro;
  res.json(orders);
});


app.use("/order", pedidosRouter);

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}.`);
});
