
import React from "react";
import axios from "axios";
import Header from "../Header";

function Prebuiltpc() {

  const products = [
    {
      id: 1,
      name: "Gaming Beast PC",
      description: "Intel i5, 16GB RAM, 512GB SSD",
      details:
        "Powered by an Intel Core i5 processor, 16GB RAM, and 512GB SSD storage, this PC delivers smooth gaming performance and fast loading speeds.",
      price: 75000,
      image:
        "https://th.bing.com/th/id/OIP.ZTjPtdJrWBxWFW4NThCT6gHaHa?w=200&h=200&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    },
    {
      id: 2,
      name: "Office PC",
      description: "Intel i3, 8GB RAM, 256GB SSD",
      details:
        "Equipped with an Intel Core i3 processor, 8GB RAM, and 256GB SSD storage, this PC is ideal for office work and everyday tasks.",
      price: 35000,
      image:
        "https://th.bing.com/th/id/OIP.m5TsIor-TrCkgiXnfZn3PAHaHa?w=180&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    },
    {
      id: 3,
      name: "Workstation PC",
      description: "Intel i7, 32GB RAM, 1TB SSD",
      details:
        "Featuring an Intel Core i7 processor, 32GB RAM, and 1TB SSD storage, this PC offers excellent performance for professional work and multitasking.",
      price: 120000,
      image:
        "https://th.bing.com/th/id/OIP.mw-wtKBY1F7Dt9pWQlq1IwHaHa?w=209&h=210&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    },
    {
      id: 4,
      name: "Budget Gaming PC",
      description: "AMD Ryzen 5, 16GB RAM, 512GB SSD",
      details:
        "Built with an AMD Ryzen 5 processor, 16GB RAM, and 512GB SSD storage, this PC provides an affordable gaming experience.",
      price: 45000,
      image:
        "https://th.bing.com/th/id/OIP.lhLcx3u0mSzmcHM_Vi3abAHaHa?w=220&h=220&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    },
    {
      id: 5,
      name: "Ultimate Gaming PC",
      description: "Intel i9, 32GB RAM, 2TB SSD",
      details:
        "Featuring an Intel Core i9 processor, 32GB RAM, and 2TB SSD storage, this PC is designed for powerful gaming and demanding applications.",
      price: 75000,
      image:
        "https://www.bing.com/th/id/OIP.IO_kC-mcpbkx7UeDv40ZlgHaHa?w=193&h=193&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2"
    },
    {
      id: 6,
      name: "Student Essential PC",
      description: "Intel i3, 8GB RAM, 512GB SSD",
      details:
        "With an Intel Core i3 processor, 8GB RAM, and 512GB SSD storage, this PC is suitable for online classes and daily learning.",
      price: 35000,
      image:
        "https://th.bing.com/th/id/OIP.8hyEI5fGzUb1_8wdHTT3RgHaJP?w=140&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    },
    {
      id: 7,
      name: "Workstation PC",
      description: "AMD Ryzen 9, 64GB RAM, 2TB SSD",
      details:
        "Powered by an AMD Ryzen 9 processor, 64GB RAM, and 2TB SSD storage, this workstation handles professional applications.",
      price: 120000,
      image:
        "https://th.bing.com/th/id/OIP.mw-wtKBY1F7Dt9pWQlq1IwHaHa?w=209&h=210&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    },
    {
      id: 8,
      name: "Budget PC",
      description: "AMD Ryzen 7, 32GB RAM, 1TB SSD",
      details:
        "Equipped with an AMD Ryzen 7 processor, 32GB RAM, and 1TB SSD storage, this PC provides smooth performance.",
      price: 45000,
      image:
        "https://th.bing.com/th/id/OIP.raWsjT6mdbSDQs4P04aLWAAAAA?w=210&h=210&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    },
    {
      id: 9,
      name: "Streaming Master PC",
      description: "Intel i7, 32GB RAM, 1TB SSD",
      details:
        "Featuring an Intel Core i7 processor, 32GB RAM, and 1TB SSD storage, this PC is perfect for video editing and creative projects.",
      price: 75000,
      image:
        "https://tse2.mm.bing.net/th/id/OIP._R4rXfNObTEFJEB52U4iKwHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
    },
    {
      id: 10,
      name: "Mini Compact PC",
      description: "Intel i3, 8GB RAM, 256GB SSD",
      details:
        "Powered by an Intel Core i3 processor, 8GB RAM, and 256GB SSD storage, this compact PC is perfect for everyday tasks.",
      price: 35000,
      image:
        "data:image/webp;base64,UklGRjwvAABXRUJQVlA4IDAvAADwlgCdASrWAAoBPp0+mUiloyIoLXj8wQATiWJtv2/0u54fuVCFPR3+T4rt8ENzpBS+rP1l9L0g/KfgCFO7GfH/4vrh/se7r80P7j+rV+QHv5/uHpAdVH6F/TN2nxzB/beFfji9ofv/7wexbmX7GNS/uL/petH+U/6n+W8dfjz9A+wL+T/0b/X+l39j2xe3/6n/meoX7VfV/+d/h/Wd+q/7/9v9Wvsv7AH5r+vH/W/6Xjh/h/9h7AX81/tP/b/yPu6/4P/z/1n+x/dj3B/U//r/0/wF/zz+6/9z/Fe2x/9vcz+1n/p90/9f/+k4/I/NJqRV58afuWYMnw8SgweNTtOEPk2ZubRv/9e0KZVMQYiCo5fAMqsKQneQIF1EegKcZb0DEEe433x6J22Al1bDKfD0zi5EYdT+ea3vqdFYKCvc6T8pj5LIy0blRkVVc4wf2u8wPo7mAGRnQxNHm7r5ly1qAeWE03+9DzuGkVXCEhLt7bk/jnhn9Nd5xzie+MhhLyhlxZOm/NKQ6BCUQyD4GCKmPN5FYpLO8jt/cguRlnb5zvRMBfgai6Bph+dPU6sJKDyalGM6mYXt4wm+Pb7ir8qkt2wl2fPbnEXUxApXDQt9wNMIjZ16Q1IAP1GVlJWUaIqzqoFVrbdiKKVx4qgfyZxxZj3IjIA9xw2liqHy/RP0BCXdWGUtl7ulFwoXkgVNj++pVbGtIncORbBORhKhpLmspUmN0P8lkQNGdHuLSGi3Zi2rWHyUBmD7+/sYZA66o8jOq8ekplwn0P51XcWrwfG1w7jOMInOSEaOEdLz2bSWTzgewOYR9gnnlHr7nLvHyHX7i6GUmcGaMNk0b8Ck1fk3ccDlLPa+bBTFbmJYHTGYbxykhuCWvXb7A0b4a2CBF1NSw6tIrFiVGr+eA+78JVqzygoEA8HBQnbyEZQedMD8PN2XN5mVjgHf6YDnWyTAyjpmLmmUhXqo3u7bz+13FgT/7CQ6gIbiH0Mu0tVMzPXc4iU3nu+npoWXSilOyAoQIteahhzO/qYvWOM5SJqp8mwa/cwAvamYT0YBgIQ91bq/flQz7NGTPvcbU7jjuopJzngYR9wwqg2Ru4xujK1TMSrN1N3aJXt/sjjgnZ4+7aLxN3BlvM/nsGpB6+CPpMUIrcvSqVq1TY6CmUm17e+B5gCn4n/PF8zUUXE0pKU3hlmYBbc2dSDwCNIWwKfldC/9fQ4Ize8H23HZMGaGdK+L4RSwQaJNeJtKUBVvct8heuroAcSLZcyMxmEvIBRNlLv0CFOOh2EKLdgGH7hCccCYj4FpyXK5C3j13mgn3exZ8iVCj4IBg3NlJbEPCVOR8ZYPpSy2Ih1AmClbt2AbPx2iqePl/r1rl4UMXji8Xy4MMBtGTj25WUFW5JvRllx82BRY8mJXaW71Sf4zQfbh34wWIc7AqWsv9E9hJJG9VPtgVVBV5F1qP+2Jjgr1pVa3ErLbrsqpIBwyQTxINmNVvTfKpO/C553sh/4kAd2ufOF6htsIMck9Z6XUlGL8zFfogAPgVyUNpPno5C5wy0izcKGVHEOEh0ZVOUMOeOEMW3mRUTm18iZ0et/e67xmg32AdPX6Mfihpjosv50YZBDbwzjwblAAAP79RpkvXXeLcnJiZSK5joOR/NG/Sw9A3Gkk68KZTBD3XmAwnwnUCmbmPQ9PIZ6LA3OwKylA+uYOKq+F5uBiOrYHbZpTljHtD1ArYgVGUYvDb85mOBpOZPeWkBdPdZUGHyvZJqnDj47NnuSmUyfgy9RvqhVosyCPDScu6w4c+mQClPEP/iTNzR/ID8g5i6uXJ/m0bTNXXe1nFtnCiTIDmXzRmxl4Kr9ys/SymjCmSjBQZgH8hlWJ9JXPJVUlIBZOyO08Pip3+EGEQUZEuJMtHZxqcQJ5FEIs5GJd64ZDOQzGtqK0n/mvCFTdP2SuwC5F7zjoO/ihFupj7iXE413S7irDsSsGkwYvq78zJKiqCn/o/gF45p3idZYLWy9Mg8/JhwGCJdVvtUZ7JDLljxEyGoTM9iCBpDLPLqw60HPPAbmz2LUFMpSlyafv1alNrsFIj0nAJFgJxvqPRmsyjKs8sMHlIyAwrV8l02X05uVBWGJauJGR7gPgR0/uoVoik8JjtW+Ae0mw3l8Lw2A0hsgRNvRmAJsXvCiTKNCS5yxBmhGjRgQ6KB/6XuYWVmFEbStEKK3wPc7a8QGyLgelFL8qyG5cfcDcqSxIBxodU26tNRZL9QfGT7oD0tq1YhjpP1GpxWwfl8qKCvAtZexI1dDAbRLBPoAE2/62fxOhwFaJoS72vcfWwVmUZrXK/4NrZgMil9Kt9uAwzWFGAav+jkqZscy5xEfAgh9TJdTB1cgO24lsSNZfJpPH4d07/uM7irTIfqYlwBry9yUUNX8kEzeU+M1Vql9KmU1OAaiZwYage2YGpo155ZbpeEYtPifIYNfsZvN5jW/IUsOhIraY77aFPzEdDTZKqZAJqRG+3gR23WOIE+tK4LO54u3piDM/KzdB7I6tTrRmUva2hVuh8yvdKGypQu89GH80lZUeORmtEB3AMdHSoXVsKib+Rrq/jKtTd5DfRE4g7RaT5DGe+QLT3d7EwcRy2l1KZJ1QmPCsel+dMStzUlfp35jiZFyXQbW0FFSrgdPzyfhlh6McQVbhZz6kwikPb+vWZ0acP4LlX6LRY5uqSgHOMqtgneCqaIbTd4byJo8lOHH9XnEOTwmuYomz25Z3BzcPMxMFEaHhWjqlpMRkguTDgBXyNENNZ185uWXo9fYcFf1DDus5N6tG0Gt+bIQwt7r49p7pDI0Lexy+2YDNbaEprMlCa66f4adeGwVMVL4z79PDeXApl7mlS+Wiou1LqyiDOOnm7EQE2/3bT4k9ehkalSE6MLlGvJtkeHI2Yyx5baHWMZAMo8H/psOGmf5fsznMLyG1E3FyhcydkwRSdqgIL31+YzzmUyYlV8f6zPwS8fgtYn6b551nKhA8G7pZ2/1gJu2Sp1gqd7N+d5W1ik813PaN+ScN1MvxHfGeI7jDz8fT/HUoMuVO438JfLTBaciLb0JeTkaeBAUR0WEW/lrU1orBo1jl09901hyddbtZWXqNpBRNdbiyCJTmhp8LqWulRr1f0P2ex7qxN1Y8ly5M4XX8fG9LLCORcrl3HomPx9+Y/UHLw5qutxaZAP2KjNCW8VSpApgCUVQVXUhv4a9uggdWPacrXfrWo7rZRJ1kkEttpNlHX7SRibdebj3lMQRyKi0y71O6hP+mp5oMvTlEaChdxmSO3mKSRh9mMbm23ht9TjZZqzUwSgAp73s15fukjS+IR3PaqRdgXO15gUeOViudXzEqY21P6Gk33KScgRigiEne9Yv3wTTUpGid50x/EPKt44uyvNnv3Zmy21DBZR4nbPO1V6DTok+xwbRcCLfUPYV5S+huUDgs3lv/N+EwAx8jf/RmeXRY+nPgp1GqgeQ3eNkHMt4iDP1VvJIlV9BzLqyZ1aPjIULqlag8fzI43LWxSjW3nw3OngmRzTBi6SlP+LqDXDAt6Eb4FCjV6xDDkql3VEP7vkY3VUyRrll98W82ILaRaAdIFknyCHs18qS/9Jkc5+MjoZKoGGW0AKs2O+u3UVJd7NejCEGL8RbwlRAk95ry0HfAjie+/LipXp4Q0GDSDN9kb4QeLbrRZiyFuFnbGhEuVGcb15OMy8ts2s9A74WaIOuUdokIKyAlcyq+pUVM8E1XOBSuS7j5vuOzowmSTpNRypmsnhEtblQUPjbevq91l4PO9bjP3Asn2ElXbYhoyHBm6tC1ep4m519U3w654ZoDnPhbA5tfwYVtKY7z4689PsphAOIUgNStyNfJzndZEKIhFvl8CeWBa/kmiLGuLvd6NyyrdecjeHApN6zh4eIMK30pj8TsC7OPNg3bl4atJqCsckVkzH/3DEOPxTo5F+Y5AtJ1Js2unXZvz9N+n7f2AKwSwXVV3QTREpEzUEF+QS92ua4k7xoFtOtq6cZ4wKlf+4fpHXIfQD0+C3MiWJmZhYnZl9awEuMuX0KbzjozXBjm54VzYQ8/KRRkGQkyWCp4ZhACelS7qM4wKhQ1Ahf4AQNyAZlDXE/6piQCEYwf3p4LUsEq5H3JulBASdE/uqc1bKBl5PM7S8w4KX+omsX8pUbSyuLK3MBK4MMNJmggLjZsn8Q3CFoYZUG3GGHfXDkbYNGuIUAxi9IkFqyCfGTfuYyqxjqfsGOZvZjJcI0awLx2hYGA1XvRhI0ZtutP9/T+rAxvtDiUZyfwtXM27e66VC1ccUyvdihuMAzBLSGQ0fczB/MXG+b3iSXVKcvNPqgsD1NQBMBKBWTePDP0jX1uVh6LaGDPOX/iY0I7zkxSYrWXSZdnmbtDlDe2Iji/2fAAwbWJo0FkG5SkNyOarxsx7IixbxTHElGnsAjgH9UM2tiQv2wvg+8rZM3VGkj5/jbV+dqGijEYV/5fWSitATrMaoWTwcPrnSXvKylvU0O5ly2XenJmoXK0kVhxbFbpy/7G8d9nQ39vgQZ3yyNtWi0Afugf6eIxbMhmZNrnUg03JTfoSn5HtEfaH1TkiGA0ziOECSltBTCqVcFGO/KhUplPwdfcFTPuPInX0oUj+6SZF5mJq4pwlN4XqYjwbiArdWbt5s6rDXw+NWIPLeptYvcp0HxLgdgrAY7wdZo3Lyj7A9aNafm3dd2+Cn2o9ZtvuceIqn+0l59Zf17bPOsVdhM39fH21Yjm0gxVZHglo5TSICfoL0dGF0RLjbKToBwr0fJJlYdGT9Sbz5tx1tZknaJpmuLq4vWoxOx0Cyc3y9COlE2NiXUi4GrwH4Fai4EQm5FpH+cMI39KNff0UVJolxRZD6ih95wF+ekEsFkBRAYuWAotQMVNMBsnkJ+L0TQmLme81GK/mljptXWJ2nxdUMfibx8LJva6QUtRHddp0rD9WKuSGTB4Sk+l8CWzCy/KF39kneT9upGTl2qJvzOm3ny8Sp4FnNv6WAjT07zQ+cLAB5SpgtPYgGnQ0fPJ0XPjZ0/JwTSm6BnZeXooHI101/MFvvqum9u0ZTdjf9yF5xLzvQCmlFd9Q4pZE2BP6z/1S7xREH2amEl9ApE5btPAiHDtft2eLbqwngiOgJt8pzMF9z4yro94+b28bsZv3MxwnkBVyMcDcT8jHWEzTnAaeeBv1W5BIdsyuQWCX0ld6LP4fKFxzyDjLVFPp6T90dVzZS67aLR1h0UgclI9/fssDAVlcjwny+em8OGfgGwh0TLDYQiohSwRPT6gtHCBbWlznq2RQ6cqkDCqEBmZCcVG8Dfb0JOog3oCdPwj5vv/sQz8XSvi/z24DHw5UQHLSxYWSNLrlZfTdAG1djbaPpmy34uTAM3UAWRC2QTASvPCYA21deoqWu3c9jxhDdLTMITKow2d+ftfuRuObKiunQir05psk0gbzaaX04SdGbXqD4dpqliq3HVo7TjZxeCeSC0LErpF0Y5nZcQ5LpgvSxquT0WFDitzQKe/QnKJyIYfQlpVjZPb6uqod8RsEVTgn6KeFcnUQZ4EDANmea+LUarXQeq/hpO67XECVjP7huo9jmh4Q08/F3SS9PFhyVdATK8s0OcyVL+qO/Qv+UUCsoKzSic0cfby9idM/awNQvaedawUFW8jLkNejn3qXaVgpRrc8CDRW0KGM5BAvFjzWjSwt3FruY96h8ggkK4GQ9xlWrxZ8Y1HZBEeYMN++b3ytNNYDlAJVTtIgG0cN9G8gy0HFzmFnNCVYYPVuiFULfmZ2TAy0Q5n6sIlM59NdDTb5umkE2uheLmZHpmHJb8atXaSj+h477tCsMbQpsMkmmqiJGd8AJAfGe6r733LHinV87mQQOawBwTeMVv4w/HdiBePzYc9uPvCCS1YgBQXZ+QnVNcSkC2zgFU5SyXnK0qHmDpBdNuyuB3FnxmDnHvMbSNVC2Jy96KMb0VrWsCt86leFxQShc8IIpfMvH0S/f+67dFjpxOx0xv3PcXPRaMtOGsm5yxLl4SclBGnvEOPNntGcg++Ltfr5lgIEy6HCGypov2KE08tDjRDjVVirHHZmgG945vN+DW41Z3qFnxufYJqCj5sqHAEnMmHwAvhDeIPsb5mqIfJcMLFWRmeKEQqfpvKK2HM8a3GxzMHT6FU2pIp8qLLyaGHCgOLzYw0zat5VcVFNAHs1/RSkAxcx2SoMEigFopVodbmpzys0sMTjPdWjBMwXaXLrPzGcR8OI+wggrkmAAM2rRS7IOdo4ePm4MIPGv84vNZ3Jq2WLWFcCXilK+45VALhZk+Ky8GomUb12gf0wqvid3Oh4qegegPuIgh9M+Dr/t5QO8b/nJvzrpncghGjjYhV7G/UFEHC56JbbiEVhiZslTEzi3GL6WcOh7wK3pROaox6tj1YNOo/Uo93YYhMe7xtyNqdsmePTnivDfiFyYxNSkbSvbx203cMs4Uk7ZzMaZMaHPgLSaM8XamuG0XvJXolp2KrylceAUQ4uPTCLp1eh0lgVqUdDH2q0u0KncUgiiwXhPVzTK+eb+2zeGqBYR7iXyMgjas892u5DDy5QkPeO/ahKvReVP61U09LQ0RzgzjDgqYYXPEN30TuZWZgc1NveCP7ioqNeLDnfy4dMu1V/bmotNJnQbgVDwwdXg3sTw8FS5qkLDELBsrN/RisEvftXNUPTy7bSyGkXzmhG1yxR0imxPdnOoPq0Yq2F3GAocMs1BneCVl38tYDQooDROoTtS1n/0UUAmclRvEtCFJqU2HRfdM/IGA3HWaGdYxGRtXnTqVVAWPIQLC+2j3oCT6CU2kgfvX+DX7vH3vmxl8dmNOjm+jbzh9Bs8QeBkqg/Z5vdsCbk18V4hVt8yJQWWc+d1MV3zwXKCkBSWuYTix7kasXBlHmIIo+kRWQ+4N/i9dr7uiRBC89h/z8zgmw5RQyogDlXL+0Yb0EbZknQaXh+r4U1svoMj6P4Evwbfa2q4WPqFb20PFnzVWTurShjBE+fo7rSkpw0c3p8bl6wIra5otiEV3mUesWsTLxRWl++6gTi33xYfvymC/t/qHvmUoXNaM1lT5lrGROJWnqnjyfHqP7wQX5sdqWQnZ49O3dsTBXw4fqOXt7MqI1X+JjdOPHbeDYP6Vj7X8yDFjh3ClCjlKEy45Rg0MXcZWExR4BOuL2jTURsN1l8WVIn9JSw3bpAiZLVM/172soImWS+ZHX3R53NktepQfD3/8qv8nygCIbR35YKTq3zKcAW+bV6JXvXxvxUL1/sKkurPUshL77nEG58NFwRRlMq4bxYFNLLCWFuueZDZSkjVxK00aqyY6yqR2uZ1/XX73WkCk4GN5sJSCM85zArxUX0+EjGAg5r74U29ExHx/UHlSg5ZOb6OLlBCnQunqADr67Ys3Wh8psdS7FAJOY0Mcwo4ZgMsTbOfi7E9nKe27V+XdSixNmT0k3brKM6/bhVCF079QssBrReMZC9eE+ZNgrT0e+msX3ndWZDIsA0/2Kxz8LZo0YG62E4lnVMgEkWRz/0r7o7yGzbIDLW1bmgzxRmPV+sZW8p/3D1H6Kb2yxgiSBoh/aKCKtb37wmVWUX+MUIKxVF9CminIl+RSyAroM/5SwkMd/2WVVehhQeZFwH6+SV9gzsuP7gCptd4UDcqud1WHHcF/PfCJz645UMnvW+2KtIxtRecTdo+PFoIWKEAAzjwvKCNMIU2uzVfWokW/kQVwxmk87W6Xu4oyTCW75vd2R9v0QOpdolrCpiMzG+P+wHD5d1+ull9D7ojNwR6XENl4rrHli6J3KwwCjW/xKR99WZd5BAlvUsRT1E8tTvdQJUHn3lJIq/iQPeIZ0h9WrjFu0NaBM8NibfaorziZFYgYYQa2HS3gkpEO834dQY4mOhydBui07eioethb4ST+qAGZjyzYZ4vDLPtSWQl3GUngWnmtNKykscPk6X28jwBZxjSwMXb4Bk31q4tKfaKtlqVkCsCr/ExBQsXcwAl7hfJlkPnHx6ya1yEi/p3Iuk3c5PHHBQ9b1hdsFRI9Hpwb91+WeNQCg5c2RxvVuEGPD9MKQZqa/c9dE0iyNjpag/BlXVUgLl+oE/Q2Ke5GQgRvTZBYGXak9zmN4OgkOLxVO/L6I7ayESyEc0VMmDkZO60EH2G41bSYoWNZd9tK3mHha5FwVPo5hu6XH1bX1MTpvosRY5PJGWu4eCjQNrPzki7K6qY8mlDtQ0XJosnsHDjmHnj9hvonWICb5d3XFezSsHPczynCVgi477wNqu529tdxX7zflAa8V7fKVhkFZ0Vm+uV+O+vcdZJOvuqWm19QhjLSSuq6VoIUresPLWMz4CAZ05lJhY89+o5f9vKWxDtW3SgXTt83co8SQrYZF403T8RtzlJsh/FLH/OyKW5uVft20z7xNcuupuy0l1wQzFcSYP/4QaPXeSQ46TC59l8Gk+8oScL2UnSE5p3IbseRaT57dbJFTcjzmWfXswy7+81hfpQV5yjIAtnNiKpgDXm6rwVGi0gRgIjfa5I2w6uwK8bMlMS89rSh35HpgTN5oAjfPQ1rlcxU80AqVleK28xmGgRK7jKEsAH2Dp2Z7xdR5+pRv+APWfOBAXqyxEx+XF9UtN60qwgWJ1WmMS3S+wBuHRuFsAWNrKvkkvPdb+Pe7116BlnGgI7UMnJnD01iCeeIacVA+sQbVAYW2ZCsKY2ZKmvrVu5fqBRZnBtg57218IIjUowyLJpOqxC92xMuI3dbF/E9AO/Qjf2vNomDBq82GH8u7U3sfPXUWdkhn8sLBCoeCdpNG0CTp32+T+FNB5nNjM4MvJ7/9SYZTSpkUClEKySFxa/ro7TXuqGvyPLy26WerFgVOnoPMMAGJGUrZMba8zigbpFj6AWQMgugqGbgN3zvPWtmRrNxKAiPLsWc5jDVwFYKx+X0H3dLnsVKzBVth/lNTfkghjSUmls39Th95gkr+cKCv9hSqL2+e7xhv7rvYdoD7amavmkGyoARZK9k4UJuTXLuzJwfDEy4nlfdr+f3q2pREnmCBw69jBw50SbspxhTUiY3BsEKxpJBbqEoqz2jzsPhfQ8syq1oDuUaDKzBxrVBRLDv+uX4TiFq3bwgcPRkX0Wu1ZXYvDaAJKs9cC9NdtD4OmuzLpplnG1Yx6IA6Ur7QUfN3cXGotHvbTKNghDR+thrup812MttVKr9XHtguet75vyw18WjRWd4JjNcoJW6NuQF/LFZxWXriRPFWlnARtoay+TUWMoOl5SyAxddilGJoD0vHx9vqieY0E2Xt7H606+41H5+WFg7I9V2eHIhqoEZwn7rxuG47faXz75q7+6b1f2RF2HlzTfCYWZTEUx6syXiDWizOucinAMa0c2Wreyx/PgXfmzzGhFSgX3is1Pm9P+xCjDfi6ZKHp9it6ZaWxwbL0PMTcMI1qN7lOpmIeEKkhBqDC3KtzAcRVsNqP3S+pezdOv3fxEGdq7oKpq7CwiyQdfeYtrOKXNcLMHczzLBsTIq8yWv+Z8XKTsSl4/D1pPgzI1b+6UzJUYn4RGv59dL3njkSL6KnKK4Kxh/qooEUQei3Mvu/Zhz0dlVv45fQtRJbmZn1XLfr/pLaqw3/elrSo/xAVt6dQWooGspWyAPJYxr46EKSd1RnyV7V9VKsw8IyEOM/0qJyCTpHs1/9MfhUPDIFNOeTf1VrUKYozcHfpXTPOkN3KpSMhI5mRH6uKysMhiCOqbbI3pBylwsOaICTEe4rUBcQvvFAcQERlNemN0EEFjiZQB63qt4/n58XP4MEkQUuDPADpCZdybRrrHD3kdSQlM7UJZjdpLz4ZkSWeal0gEB+gL59e0jy5S+sPei8JY3Fe6LvrZ8zxAnyBC1vksbWXHmqDo3mBEV0IKkenzOymjBBA36AdZw/iqxgaroM8Nl2MSKWuFPa+ID1A0NJu/mWPXbk/ss1L4Qhk43gLrHRBXaYOTb8ndO2aJWNRkAS3oMp76xnjLbT9nfjYNkQ/1I9ssa4p+cgyK/WOTUHZXnuHW7pgJ3qmTR//qXZExw+akE/p05tdCucslcHFvbkP+bki6pxi/B1VUn3hYCwVQaaBAL6FqTfzaAoIJNbHkWt/xxc6cmui1LA3R+48KTodgJPsE8RvH1vQxJLFY3UPcZ7630t2j/+zRWHBTESjyOJJREKveAkbZP1C/GxUmW5uGVl9O/7QDG4eYH7fZF0P09Qv+SJQInwtz3iU9D0ZKf7vZrYhc4TFVkFr+Ivt2vL6mLUfCQeNcGG3sXphyw/Cyl/b1GwCyx+Pj1Fa6DSxAn6SnZSkUmQSPz0DDo8Gdy8JcpfCaDqbs/YpdDtH/bNvJd7/XQcl7mUWThaLOWkK8CYJkBjeQ9X9Xnn6HQPNCzYIh0qCzAYTeq4GUwq+RGboXn7BV44HQk3G0DTAvWEqJNHyqEcMW+/Unus/TMGOQ+vSTWymISRLORHmqBpUAJphj1wOqDZK9ctFxvvi6pfndzFqLB2Cs6lZ4rXle9BFDmC5DU41/tZdamO+lGk0UUXQXSGUArYySvxwmsv0J7VuAg5BKst90rT/0mOedMi14vjRocXIcllneKPA/yNDOazzOxW8DFH8ASgHdG0UYgsB02gzSoQ3i5qnBu9ukJhno4Ap0fIvvKzFZLPIK2EDPNFfKLL15GGl1FQfDJGZKkshMd8lb0AI52tsgymLWZwu7FldBL9+Ozdp73bATBefU/5YNXl73hqllhlOitZ0GHMQ9Hp3NAghD+ACUgmulxXn1yiCRVXfxifMWFaX7WSlp3CqzmNjeoFlna59O7jLEl8kjan8pwPlFHCVa25DI5EnlaqTEiPR7FeBCqmdpD9h9N2evz6JCY4BRWz9QysgLfy0bISyz2bTLTCmjS+e/lD19DTW8Hyk3ezttFr62DPxGCi7/GsCY0YJ1JC8MfdzSt4weaGt6JWYV/F8B0BEBi+TCJij7jHQJ9yEaKhVhEgujO0O9Km2bpTmGk+C5Ov14oTvMluIX8i7jh8uDtg3CWsPKcUMoC2xWVzVR01l9Vx2tO1pmr8XUjOItTb8EcUjRsA3fqI+l9Yhw0c1RNyr/jSHnP2l7bxp/e0/8OWnPu8vy5tbSsuiiMWkASjLvJzxCEUdN7VUBOrCOrdYlcb5x/AHxR66lL1G92jCQ2aOvMiUXdOUN9uojnTvSzhPvnnqCc958QLNOqIO6GBFuf031xfso572wKeg3jVXgi3mLBVjbGxms41XAO25mbdHNROseZncjPEYZKNSU7IVVaqum0YLcCepWYOeS2Yx2o0ItY2L/gSH/43RD2Kv20wkczeFHcu3MlK3sOs3+epH1SwWuZFg/rsuFDXjUCmUWDTNeVHHuLp9asjb9JipXkjOqDxwln4dlTDH4C09hHF6+iEI6Jl9R8Z27uUyaMcxamwz4ONls02TMv5PH9Rdka+tf7uhu7wugTPvDV+T+0ChPE8cw7XhfXCerj3FYmzzJgWOzbdDokYZkXOP6Sj0hcm1RX0HxfwJkHBI5KrgEIkyOyhtuhUbkzxijDDZhPPSGQrRxVe8VxghRQrC7qJYb4qXZdmQn4kIQA7GJ+kQKszdjDvEThx4xcJJlpD+nZR1f1Qh7tl4mI8LNDwG7zVkrT8hDa1zzBuOoIA6P0F9VfSmPb8qo+UjtpmMNAEU7hUjqQqVX+WadrNQc2bk1EFtWxoObw+p141brR5clYgU7YQFc6E0xEjyvi1iA5i2rb8Wq4FLTB967aEmisBCuBbQIawrVW0HxmBh6MUpKnI/nFKiOMEtSMHRDyvY34ekvrUhlEsnUSuN+tYg09SgB8AuH1hnS3RaOOTykfmkm9PiypuNxlzpTi0lwBuI1kbN2jcmnLaVIhP+UQ+bHKPhLiGAPISnICSuOFm+RtTG6sK5cZjLFAdVw7/sGZTJ/47v+qAG1s+oiQnI1hD9YOpSWB66BVgCISrCnR1sAK2y1zl4XrCwq/OdyE0Q0ccECJ5oflcePvrdHMGE7z2+Oyspn6dTlTz44OunrchJggNeTr3ccmqaqtoUwkbxW1SaF8Rh/+A2QCIcUGCOEHmTYZsZu1Ln6FZwwqtJm1XcDv+mGoeJj3lmh+OBLh5OT4rbvtexrn8TLNOvRNzGdXhqmoT5pcnEiAPeipEtHZVPAar3XAP/bgRaIls2HXgvoseEcx6rGaEqN7io1DT2TsToGS+64hK63c1ZaFZgusQzUNonZgNJTAGoodjZ64b4G29CBFsL4VyREp3cVQOjGkXqFBuaS4I70+R0YxoP45yF7b7k2gISuSlZ/v7aE/IfAZ0E4vtbiXfilEdOi6gbqpnANeKWfZ1lMd9198OfqzbChM8QifwYsYAXBrWrra8/Op55yVBUupEiNC1QNLQ/eaLbyRnrRcf3f9eWUneVxje/FYU5q2UetotAGHxKgb6t6jIAt9YHNWB9G8GIdT5i+U+DF9RyPzDrv0NQTFJjQtgLnMvFhvY6UzegyL6r6Ik0wLUEeOc7//tZKL9IbTr2C61O2gas6F9wcih8s4Hg4uzq/aVrH5xESRWmFRw5OsZQ9SA2J1SyC5Vb13RW2t3Q13QrGAIzmSUpwmMN70qcAe1TGRFxuSgBiENwYwrP+OanekEEHSBxs80GpwvGdDOr/Y4jTbeH3ywX4qScQdfvoYoHDov79QCDffXXe4E/nV/mFIpR/joBrmETS414CCAo1hUKlfG6QeFqj9i71LtyDEGB/z1Ew+0xApzjmXWjCjoPzyQUmnTIPRdLQAxiduBOY/6RxMoxg8lxR/6FOUVv+YbXd3dqEvTyInwaRL/5CTc4Uoyeytxi3XWhi8OJxNm9m7DNDypOKe1EdRb4Nz9KMFcxNrSRvFkh44+/rpq0UsGtSrNa/fCePFNDGluUtU5LmG0VqcFzwbqLbYxD1l0MF5BgIxfO0Kcr3yKSIGxn+cFH9mfAf0YX11r7RU+eDfXqVYANPrJDKrUcWi3C7Jh7dbjMWOBFKjuHusRUBpALnai3+NZ5hlc9OJTvbvlB3umafAvvMBWTBQ8EkNpDQm7xa14Cq8wJEeB7ixVWuLcyevs76Voh/KIHxR/mTW3TzoEBcbDjjni5Fn98QGD9yI44fMIJM4WQPSne+bu5lFhh656WeW8ieBFa66uIVEY+AyXk4LYrC6PqEPBIy/afTYHFMbI0CuXY7w4NaHT7zQObxEKvefhp2NPRDn8vGR7rkziDM8GfD5fX0Ok2/mAeJGOJpu19qvyw5S6P5Jz3h1IAACRlRLiyBmppzfAoVcY76bpLwtXVG2FXrfGY7Iv8E+bfzgbmv3AeO4fWk3cgede3SX9bPnwzJ0JcCbXqn8x9zPI98jv1e7sJ+dRjhEjLSPkApQPpwvRe16Q3EMllQm0Rb2CvixUxxtmkkuXI76lPEKu9HnPVuBSbb6NYeqDcT7fmRoE2Fwg7J6AY535R4MjXKE/YAywJhzp6GB4x0kcey4F0g1PFCY7lLqxDYbUU8Cg0MFgj0fJLKv3fZoCtajn3sIg9srPXVX6qRZiPy5dwxvK8W9L24uECN5wzLQKgc87ksX/E597HAURfmrhr5hbZr0mbVs/fgVHALVxg8m3kAy4qm9UcYphJ0ZqJG3/Un3I9U8B9V29FR+cf6cEYQeO9JNIBnigxZUJwXy7Un0QUAD6AJ2aqgGt+grD8MbmYf2WF9qqA58wo4pAkB+EsA6uQfds//6Xlwklcabf5pgKuK3IrhnTfgft6O19cidiAv5AcusfNikoujEOPFy8RzqLyOiPQHvSTW9+lvgCmyCaOVfDyXK3syhzysUj1y/YHiSObA1wjOR7WHnJsEYX2OqBHUH8neYnxJfF2uLRyxMMNTtwT0Hh+krEe1eZ6+n7Wqja2CcEhJ9XXifzRE8SJ7G7hgk7APSk8Xaak/ZhH6BmQp0Vgdi313zk5BVtoKR66Px1Xi1plnGPAqdhqh5tY2asu3JvDdmvcbecoI3zC/JgsHIz8BHB/qr3cf/qV03/+qKWHjNv7It3rGxuJayGsXPuOun2RuJa7eXy8OWmaP0tS9ognYujgyQYCJqY5xbIA9ImPVS6IgcJNk9YTtDPN03YLWaNisyli+82vW8ey7f2WWpMcdyA0dpL0K+u3eUMO9Jf3bovR651mY5ou+l10QU9+rKL3TLkhPeIkX6ri7usx1AGeWu8tpuqk59a9yXLC6/ZHRAl7c4PfpwYFGIB8JcziC1CMx4KyXl4vEce9A42Wh49E9OFJLynJplADm3874l6tmXFABkNGfNAcX1GGfFhbh8ec4cyovFTsUSYwrApJNdXHo6/uJCLYAarV4wn0b3dfDQF6fEqB7Mpk8HqMhZnBk6dRw8AwSqr9rYsCKsownZP27GB7nOn0hKcyvuKxdSBBQwxWZFQeUrCs4l5TTxc7cz+HRTK0ymW0Awqo64HVsT+0diPwYn6mfl61jbg7/m/eK67YSdy/c5v/IHnf35xLR9kK/mncD8VQ/ihc4pYiPmGcD2/IwwOnwb8U4UUXWjnRYHBqOKSJlDF4wDhMvxysfxmnJOSDWNqacuAlP6gTSXyxF9n17qfdEAC7AEYtcZIK5Po2ckGNGTwHQ+ugqXtuToZAt8c3YZl9GuC1bMLF2FmiL55hg4Mq+9VXbRCCnOZNvKvgY7ySkIWWKobrnaQOq8fpJ8kqhrm6K+Aa3x+AV1IWjOfSHoDKsZ37mx69t1WgkNnroNKz3YhG6lYAk3HX98urVRc+P3jT4zQr4YOH1x5a30VuXIfoM9YsEMEB8HKS/JrccKHfKMp8+O9MoReRmQLkS1b2Wpk3cwh54pnrNJky3e5FyUj8M0xWH2Kw5SD31Q5Yldhd/q9N56+3Mcw/oHuKdXwMBBVisDgODJw8JwGaANvBwomaTg6koHO7VMqiP5ROeK3Fna1zWUWqP4ozsVBgM62kgyUmwHxulRPdkXouHMuOu16cUybPmhNaACVjotle+wSL/2VccdE2J9+jyA3X3+P9jWRoQWbNu5EensIv2x3KG0H271uGnaERjItMa6M1FXD580GdOCMNPyZo4beMNautBQ2uPsLc42HZh2OOVc+An11AXZr5/wGVYpQNRpApAryRkFhkxpuDJ0QcOCwgFXs4/3poDX5OZ75jHG5DqbCPMhPxsGhQexlNtLbcB3e8IQJBAJ/SUuMQahBUTVC+JpCPLtkZjFmDyL+Fmjj+yybd7mHVzJwbq5/3Jyy0S8PZeXzqjLzi0Y4VEKFrNk6X3qoL2bA4ZL5abXAHwShIWpgMaZVcdcIDOn9fVxBUbp2fcn5xanAlZH71Lb43CGBqOPocD49Zkb2f+JQKrnW3dxyM39GXNTa8GcG4f/WVwZZhw7n5nVGNNCoak6DzN383W1z4ZumylS1o6woPWnTLTYWh7YNp942URBqgeVQb2c8WdFBwgGAoKRFAsuJ6kpnVcuQXlbgOTf/6jsYAHsUc11SZ1f+xs6/x9jNb3LvjM5grTNpM2IeBtaHcXmLyDf3+5N0eK48JCVn6a86hzI66DTVdZIcgZp+a7cfvDr7qWj7maE8oGfW6Km4lAHO+jCk83GBB/ZC9AC3xpJX/YSggLYhJRkJrghmSN/tQ+0rkR9HqfUFdJVJELY+nnWE5ZiOJPMBUwrzbEisT/a03PDCJhEAj1Wtrn1HJ95wQu5H8i2MvLTGJeLCg997S1wHVl7HVGAlwGoO1/vBs80DNXZM+kxBSy9aWqUZwQkkoAVoa2aN5axyUt8gTgpL1MxjwTdjZm0Acn114dW2pZAZqKl5gaX+WJXKxwskDslI/yWoNsGdR6w9PB3n9/DcCW+b5kEJPsrPpoAVazLQKX9Zj3GFHCcRRLrYD2tE6phiiggD63XcnD10QEOsAHhsjOz18eGr7iBZwdq7XnUsgm4berzW3FAVpmc0uswWWLTNHL4BqdYYvtdeYy2gQipLDciK/8ADYeWDkTVnGu7PZn96Kh38R/5mibXqIRrGrjjZH8O/0Jm/ot1CynzbgQupalYPR6jgRep4G9aWxU0JD/PetCT2MgZsJwFVQWa92MlCv2gOWTy6spy04etIU6gha5McNcRbYe4nOqAzSICY8voHk/k0zz0CiZn/kefR2mABmb3xSVAAAA=="
    },
    {
      id: 11,
      name: "Creator PC",
      description: "AMD Ryzen 5, 16GB RAM, 512GB SSD",
      details:
        "Designed with an AMD Ryzen 5 processor, 16GB RAM, and 512GB SSD storage, this PC is suitable for everyday computing.",
      price: 120000,
      image:
        "https://www.bing.com/th/id/OIP.z9Ak7ejOA2b42_VUu2y8dQHaHa?w=193&h=193&c=8&rs=1&qlt=90&o=6&dpr=1.3&pid=ImgAns&rm=2"
    },
    {
      id: 12,
      name: "Streaming Master PC",
      description: "AMD Ryzen 9, 64GB RAM, 2TB SSD",
      details:
        "Powered by an AMD Ryzen 9 processor, 64GB RAM, and 2TB SSD storage, this PC is ideal for content creation and graphic design.",
      price: 45000,
      image:
        "https://th.bing.com/th/id/OIP.EC7HaLvQ8dU5u2x2RLFr4wHaHa?w=175&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    }
  ];

  // Add selected product to JSON Server
  const handleAdd = async (product) => {

    const cartProduct = {
      name: product.name,
      description: product.description,
      price: product.price,
      quantity: 1,
      image: product.image
    };

    try {
      const response = await axios.post(
        "http://localhost:3000/cart",
        cartProduct
      );

      alert("Product added to cart successfully!");

      console.log("Added product:", response.data);

    } catch (error) {
      console.error("Error adding product:", error);
      alert("Unable to add product. Check JSON Server.");
    }
  };


const addToCart = async (pc) => {
    try {
      await axios.post("http://localhost:3000/cart", {
        ...pc,
        quantity: 1
      });

      alert("Added to Cart!");
    } catch (error) {
      console.log(error);
      alert("Failed to add to cart!");
    }
  };


return (
  <>
    <Header />

    <div className="min-h-screen bg-linear-to-b from-[#55554F] via-[#302C23] to-[#1A1A1A] text-[#EAEAEA] px-5 py-10">

  <div className="max-w-9xl mx-auto px-4 mt-10 pb-12">

    {/* Heading */}
    <div className="text-center mb-10">

      <span className="inline-block bg-[#3A3328]/70 backdrop-blur-xl text-[#D4C16A] border border-[#B8A15A]/40 px-4 py-2 rounded-full text-sm font-bold mb-4">
        READY-TO-GO BUILDS
      </span>

      <h2 className="text-3xl md:text-4xl font-extrabold text-[#EAEAEA]">
        Prebuilt <span className="text-[#B8A15A]">PCs</span>
      </h2>

      <p className="text-gray-300 mt-3 text-sm md:text-base">
        Explore powerful PC builds designed for your needs.
      </p>

      <div className="w-20 h-1 bg-[#B7FF3C] rounded-full mx-auto mt-5"></div>

    </div>

    {/* Product Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

      {products.map((product) => (

        <div key={product.id}>

          <section className="h-full max-w-130 mx-auto flex flex-col bg-[#1A1A1A]/80 backdrop-blur-2xl border border-[#B8A15A]/25 rounded-2xl shadow-xl shadow-black/30 overflow-hidden hover:border-[#B7FF3C]/50 hover:-translate-y-1 hover:shadow-2xl transition duration-300">

            {/* Product Image */}
            <div className="bg-[#3A3328]/40 border-b border-[#B8A15A]/20 p-4">

              <img
                src={product.image}
                className="w-full h-50 object-contain rounded-xl"
                alt={product.name}
              />

            </div>

            {/* Product Details */}
            <div className="p-5 flex flex-col flex-1">

              <h4 className="text-xl font-bold text-[#EAEAEA] mb-3">
                {product.name}
              </h4>

              <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1">
                {product.details}
              </p>

              {/* Price */}
              <h5 className="text-xl font-extrabold text-[#B7FF3C] mb-5">
                Price: ₹{product.price.toLocaleString("en-IN")}
              </h5>

              {/* Add to Cart */}
              <button
                className="w-full bg-[#B7FF3C] hover:bg-[#D4FF78] text-[#121212] font-bold py-3 px-4 rounded-xl shadow-lg shadow-[#B7FF3C]/10 transition duration-300"
                onClick={() => handleAdd(product)}
              >
                Add to Cart
              </button>

            </div>

          </section>

        </div>

      ))}

    </div>

  </div>

</div>
  </>
);










  
}

export default Prebuiltpc;
